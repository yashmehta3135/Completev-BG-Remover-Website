import { Wand2, Zap, Shield, Image as ImageIcon, Crown, Sparkles, Check, ArrowRight, Github, Twitter } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { BackgroundRemover } from "@/components/BackgroundRemover";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero.jpg";

const features = [
  { icon: Wand2, title: "AI-powered precision", desc: "Detects hair, fur, and complex edges automatically with stunning accuracy." },
  { icon: Zap, title: "Lightning fast", desc: "Most images are processed in under 5 seconds — no waiting around." },
  { icon: Shield, title: "Private by default", desc: "Images are processed in memory and never permanently stored on our servers." },
  { icon: ImageIcon, title: "Transparent PNG", desc: "Download a clean cutout ready to drop into any design or product photo." },
];

const steps = [
  { n: "01", title: "Upload your image", desc: "Drag & drop a JPG, PNG, or WEBP — up to 10MB on the free plan." },
  { n: "02", title: "AI removes the background", desc: "Our model isolates the subject in seconds with pixel-perfect edges." },
  { n: "03", title: "Download or edit", desc: "Grab a transparent PNG instantly, or swap in a new background." },
];

const testimonials = [
  { quote: "Cut my product-photo workflow from hours to minutes. Game changer for my Etsy store.", name: "Maya R.", role: "E-commerce seller" },
  { quote: "The edges around hair are unbelievable. I stopped paying for the big-name tool.", name: "Daniel K.", role: "Freelance designer" },
  { quote: "Finally a tool that's actually fast on my potato laptop.", name: "Priya S.", role: "Content creator" },
];

const Index = () => {
  return (
    <div id="top" className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs sm:text-sm text-muted-foreground mb-6">
              <Sparkles className="h-3.5 w-3.5 text-secondary" />
              Powered by state-of-the-art AI
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              Remove backgrounds <br />
              <span className="text-gradient">instantly with AI</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Grow Easy turns any photo into a clean, transparent cutout in seconds.
              Built for creators, e-commerce sellers, designers, and anyone who needs perfect images — fast.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <Button asChild variant="hero" size="lg">
                <a href="#upload">Try it free <ArrowRight className="h-5 w-5" /></a>
              </Button>
              <Button asChild variant="glass" size="lg">
                <a href="#how">How it works</a>
              </Button>
            </div>
          </div>

          <div className="relative mt-16 max-w-5xl mx-auto">
            <div className="absolute -inset-8 bg-gradient-primary opacity-20 blur-3xl rounded-full" aria-hidden />
            <img
              src={heroImg}
              alt="AI background removal with floating photos and color particles"
              width={1920}
              height={1080}
              className="relative rounded-3xl shadow-card border border-border/50"
            />
          </div>
        </div>
      </section>

      {/* UPLOAD */}
      <section id="upload" className="py-16 sm:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Try it now — no signup required</h2>
            <p className="mt-3 text-muted-foreground">Drop your first image and watch the magic happen.</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <BackgroundRemover />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 sm:py-28">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Built for speed and precision</h2>
            <p className="mt-3 text-muted-foreground">Everything you need to ship great-looking images.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f) => (
              <article key={f.title} className="glass rounded-2xl p-6 shadow-soft hover:-translate-y-1 transition-transform">
                <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center shadow-glow mb-4">
                  <f.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-1.5">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-20 sm:py-28">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Three steps. That's it.</h2>
            <p className="mt-3 text-muted-foreground">From raw photo to transparent PNG in under a minute.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {steps.map((s) => (
              <div key={s.n} className="glass rounded-2xl p-7 shadow-soft relative overflow-hidden">
                <span className="absolute -top-2 -right-2 text-7xl font-bold text-gradient opacity-20 leading-none">{s.n}</span>
                <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 sm:py-28">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Simple, honest pricing</h2>
            <p className="mt-3 text-muted-foreground">Start free. Upgrade when you need more.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="glass rounded-3xl p-8 shadow-soft">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Free</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">Get started</span>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-bold">$0</span>
                <span className="text-muted-foreground">/forever</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm">
                {["5 images per day", "Up to 10MB per file", "Standard resolution", "Watermark on download"].map((t) => (
                  <li key={t} className="flex gap-2 items-center"><Check className="h-4 w-4 text-secondary" /> {t}</li>
                ))}
              </ul>
              <Button asChild variant="glass" size="lg" className="w-full">
                <a href="#upload">Start free</a>
              </Button>
            </div>

            <div className="relative glass rounded-3xl p-8 shadow-card border-primary/30 ring-1 ring-primary/30">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-gradient-primary text-primary-foreground shadow-glow">
                  <Crown className="h-3 w-3" /> Most popular
                </span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Pro</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-secondary/20 text-secondary">Coming soon</span>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-bold">$9</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm">
                {["Unlimited images", "Up to 25MB per file", "Full HD resolution", "No watermark", "Background editor & blur", "Image history & dashboard"].map((t) => (
                  <li key={t} className="flex gap-2 items-center"><Check className="h-4 w-4 text-secondary" /> {t}</li>
                ))}
              </ul>
              <Button variant="hero" size="lg" className="w-full" disabled>
                Upgrade to Pro
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 sm:py-28">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Loved by creators worldwide</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <figure key={t.name} className="glass rounded-2xl p-6 shadow-soft">
                <blockquote className="text-sm leading-relaxed text-foreground/90">"{t.quote}"</blockquote>
                <figcaption className="mt-5 text-sm">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-muted-foreground text-xs">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container">
          <div className="glass rounded-3xl p-10 sm:p-16 text-center shadow-card relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-primary opacity-20" aria-hidden />
            <div className="relative">
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Ready to ship better images?</h2>
              <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
                Try Grow Easy now — no credit card, no signup. Just drop an image.
              </p>
              <div className="mt-8">
                <Button asChild variant="hero" size="xl">
                  <a href="#upload">Remove a background <ArrowRight className="h-5 w-5" /></a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-border/50">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="grid place-items-center h-7 w-7 rounded-md bg-gradient-primary">
              <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
            </span>
            <span>© {new Date().getFullYear()} Grow Easy. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4 text-muted-foreground">
            <a href="#" aria-label="Twitter" className="hover:text-foreground transition-colors"><Twitter className="h-4 w-4" /></a>
            <a href="#" aria-label="GitHub" className="hover:text-foreground transition-colors"><Github className="h-4 w-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
