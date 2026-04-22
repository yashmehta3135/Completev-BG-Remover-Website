import { useCallback, useRef, useState } from "react";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";
import { Upload, Loader2, Download, RefreshCcw, ImageIcon, AlertCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 10 * 1024 * 1024; // 10MB

type Status = "idle" | "loading" | "success" | "error";

export const BackgroundRemover = () => {
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const progressTimer = useRef<number | null>(null);

  const reset = () => {
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    if (processedUrl) URL.revokeObjectURL(processedUrl);
    setOriginalUrl(null);
    setProcessedUrl(null);
    setStatus("idle");
    setError(null);
    setProgress(0);
  };

  const startFakeProgress = () => {
    setProgress(8);
    progressTimer.current = window.setInterval(() => {
      setProgress((p) => (p < 90 ? p + Math.max(1, (90 - p) * 0.08) : p));
    }, 200);
  };
  const stopFakeProgress = () => {
    if (progressTimer.current) {
      clearInterval(progressTimer.current);
      progressTimer.current = null;
    }
  };

  const processFile = useCallback(async (file: File, attempt = 1) => {
    if (!ACCEPTED.includes(file.type)) {
      toast.error("Unsupported file. Use JPG, PNG, or WEBP.");
      return;
    }
    if (file.size > MAX_BYTES) {
      toast.error("File too large. Max 10MB on the free plan.");
      return;
    }

    if (originalUrl) URL.revokeObjectURL(originalUrl);
    if (processedUrl) URL.revokeObjectURL(processedUrl);
    setProcessedUrl(null);
    setError(null);

    const objectUrl = URL.createObjectURL(file);
    setOriginalUrl(objectUrl);
    setStatus("loading");
    startFakeProgress();

    try {
      const formData = new FormData();
      formData.append("image", file);

      const { data, error: fnError } = await supabase.functions.invoke("remove-bg", {
        body: formData,
      });

      if (fnError) throw fnError;
      if (!(data instanceof Blob)) throw new Error("Unexpected response from server.");

      const outUrl = URL.createObjectURL(data);
      setProcessedUrl(outUrl);
      setProgress(100);
      setStatus("success");
      toast.success("Background removed!");
    } catch (e: any) {
      console.error("remove-bg error", e);
      if (attempt < 2) {
        toast.message("Retrying…");
        stopFakeProgress();
        return processFile(file, attempt + 1);
      }
      setError(e?.message || "Something went wrong. Please try again.");
      setStatus("error");
      toast.error("Failed to remove background.");
    } finally {
      stopFakeProgress();
    }
  }, [originalUrl, processedUrl]);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const downloadProcessed = () => {
    if (!processedUrl) return;
    const a = document.createElement("a");
    a.href = processedUrl;
    a.download = "grow-easy-removed-bg.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="w-full">
      {!originalUrl && (
        <label
          htmlFor="ge-file"
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          className={`group block cursor-pointer glass rounded-3xl p-8 sm:p-12 text-center transition-all
            ${isDragging ? "ring-2 ring-primary scale-[1.01] shadow-glow" : "hover:ring-1 hover:ring-primary/40 hover:shadow-soft"}`}
        >
          <input
            ref={inputRef}
            id="ge-file"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) processFile(f);
            }}
          />
          <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-primary grid place-items-center shadow-glow animate-pulse-glow mb-5">
            <Upload className="h-7 w-7 text-primary-foreground" />
          </div>
          <h3 className="text-xl sm:text-2xl font-semibold mb-2">Drop an image to remove its background</h3>
          <p className="text-muted-foreground mb-6 text-sm sm:text-base">
            JPG, PNG, or WEBP — up to 10MB. Processed in seconds by AI.
          </p>
          <Button type="button" variant="hero" size="lg" onClick={(e) => { e.preventDefault(); inputRef.current?.click(); }}>
            <ImageIcon className="h-5 w-5" />
            Choose image
          </Button>
          <p className="text-xs text-muted-foreground mt-4">Your image is never stored — auto-deleted after processing.</p>
        </label>
      )}

      {originalUrl && (
        <div className="glass rounded-3xl p-4 sm:p-6 shadow-card">
          <div className="relative rounded-2xl overflow-hidden checker-bg aspect-[4/3] sm:aspect-video">
            {status === "loading" && (
              <div className="absolute inset-0 z-10 grid place-items-center bg-background/60 backdrop-blur-sm">
                <div className="text-center">
                  <Loader2 className="h-10 w-10 mx-auto mb-3 animate-spin text-primary" />
                  <p className="text-sm text-muted-foreground mb-3">Removing background with AI…</p>
                  <div className="w-64 h-2 rounded-full bg-muted overflow-hidden mx-auto">
                    <div
                      className="h-full bg-gradient-primary transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>
            )}

            {status === "error" && (
              <div className="absolute inset-0 z-10 grid place-items-center bg-background/70 backdrop-blur-sm p-6">
                <div className="text-center max-w-md">
                  <AlertCircle className="h-10 w-10 mx-auto mb-3 text-destructive" />
                  <p className="font-medium mb-1">Processing failed</p>
                  <p className="text-sm text-muted-foreground mb-4">{error}</p>
                  <Button variant="hero" size="sm" onClick={reset}>
                    <RefreshCcw className="h-4 w-4" /> Try another image
                  </Button>
                </div>
              </div>
            )}

            {processedUrl ? (
              <ReactCompareSlider
                itemOne={<ReactCompareSliderImage src={originalUrl} alt="Original" />}
                itemTwo={<ReactCompareSliderImage src={processedUrl} alt="Background removed" />}
                style={{ height: "100%", width: "100%" }}
              />
            ) : (
              <img src={originalUrl} alt="Uploaded preview" className="h-full w-full object-contain" />
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-3 items-center justify-between">
            <div className="text-sm text-muted-foreground flex items-center gap-2">
              {status === "success" && (
                <>
                  <Sparkles className="h-4 w-4 text-secondary" />
                  Drag the slider to compare before / after
                </>
              )}
            </div>
            <div className="flex gap-2 ml-auto">
              <Button variant="glass" size="sm" onClick={reset}>
                <RefreshCcw className="h-4 w-4" /> New image
              </Button>
              <Button
                variant="success"
                size="sm"
                disabled={!processedUrl}
                onClick={downloadProcessed}
              >
                <Download className="h-4 w-4" /> Download PNG
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
