const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get("REMOVE_BG_API_KEY");
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "REMOVE_BG_API_KEY is not configured." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return new Response(
        JSON.stringify({ error: "Expected multipart/form-data with an 'image' field." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const incoming = await req.formData();
    const file = incoming.get("image");
    if (!(file instanceof File)) {
      return new Response(
        JSON.stringify({ error: "Missing 'image' file in form data." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Validate type & size (max 10MB on free tier)
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      return new Response(
        JSON.stringify({ error: "Unsupported file type. Use JPG, PNG, or WEBP." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    const MAX = 10 * 1024 * 1024;
    if (file.size > MAX) {
      return new Response(
        JSON.stringify({ error: "File too large. Max 10MB." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const forward = new FormData();
    forward.append("image_file", file, file.name || "upload.png");
    forward.append("size", "auto");
    forward.append("format", "png");

    const upstream = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: { "X-Api-Key": apiKey },
      body: forward,
    });

    if (!upstream.ok) {
      const txt = await upstream.text();
      console.error("remove.bg error", upstream.status, txt);
      return new Response(
        JSON.stringify({ error: "Background removal failed.", status: upstream.status, details: txt.slice(0, 500) }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const buf = await upstream.arrayBuffer();
    return new Response(buf, {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "image/png",
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("remove-bg unexpected", err);
    return new Response(
      JSON.stringify({ error: "Unexpected server error.", details: String(err) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
