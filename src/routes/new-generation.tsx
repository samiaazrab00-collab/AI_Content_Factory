import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2, CheckCircle2, AlertTriangle, Eye, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { FullPackageModal } from "@/components/full-package-modal";
import type { ContentPackage, Platform } from "@/lib/content-package";

const WEBHOOK_URL = "https://sania001.app.n8n.cloud/webhook/content-factory";

export const Route = createFileRoute("/new-generation")({
  head: () => ({
    meta: [
      { title: "New Generation — Content Factory" },
      {
        name: "description",
        content:
          "Create a full multi-channel content package: blog post, social copy for LinkedIn, Instagram, X, YouTube and Facebook, plus image prompts.",
      },
      { property: "og:title", content: "New Generation — Content Factory" },
      {
        property: "og:description",
        content: "Turn one topic into a full multi-channel content package in seconds.",
      },
    ],
  }),
  component: NewGeneration,
});

const PLATFORMS: { id: Platform; label: string }[] = [
  { id: "blog", label: "Blog" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "instagram", label: "Instagram" },
  { id: "x", label: "X (Twitter)" },
  { id: "youtube", label: "YouTube" },
  { id: "facebook", label: "Facebook" },
];

const LOADING_STEPS = [
  "Generating blog…",
  "Creating social posts…",
  "Crafting image prompts…",
  "Polishing final package…",
];

function NewGeneration() {
  const [topic, setTopic] = useState("");
  const [primaryKeyword, setPrimaryKeyword] = useState("");
  const [brandVoice, setBrandVoice] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [cta, setCta] = useState("");
  const [platforms, setPlatforms] = useState<Platform[]>(PLATFORMS.map((p) => p.id));

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [pkg, setPkg] = useState<ContentPackage | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!loading) return;
    setLoadingStep(0);
    const t = setInterval(() => {
      setLoadingStep((s) => (s + 1) % LOADING_STEPS.length);
    }, 1800);
    return () => clearInterval(t);
  }, [loading]);

  const togglePlatform = (id: Platform) => {
    setPlatforms((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  const reset = () => {
    setPkg(null);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      toast.error("Please enter a topic to generate content.");
      return;
    }
    setLoading(true);
    setError(null);
    setPkg(null);

    const requestId =
      globalThis.crypto?.randomUUID?.() ??
      `req_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          primary_keyword: primaryKeyword,
          brand_voice: brandVoice,
          target_audience: targetAudience,
          cta,
          platforms,
          request_id: requestId,
        }),
      });

      if (!res.ok) throw new Error(`Webhook responded with ${res.status}`);

      const contentType = res.headers.get("content-type") ?? "";
      let data: ContentPackage;
      if (contentType.includes("application/json")) {
        const raw = await res.json();
        data = Array.isArray(raw) ? (raw[0] ?? {}) : raw;
      } else {
        const text = await res.text();
        try {
          const parsed = JSON.parse(text);
          data = Array.isArray(parsed) ? (parsed[0] ?? {}) : parsed;
        } catch {
          data = { blog: { content: text } };
        }
      }

      const enriched: ContentPackage = {
        ...data,
        request_id: data.request_id ?? requestId,
        topic: data.topic ?? topic,
        status: data.status ?? "Queued for Review",
        generated_at: data.generated_at ?? new Date().toISOString(),
      };

      setPkg(enriched);
      toast.success("Content package generated successfully!");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      setError(
        `We couldn't reach the generator (${msg}). Please check your connection and try again.`,
      );
      toast.error("Generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Create Content Package
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Describe your idea. We'll generate a full multi-channel content bundle in seconds.
        </p>
      </div>

      <Card className="border-border shadow-card">
        <CardContent className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="topic" className="text-sm font-medium">
                Topic / Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="topic"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. How AI is transforming small business marketing in 2026"
                className="h-12 text-base"
                disabled={loading}
              />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="keyword" className="text-sm font-medium">
                  Primary Keyword
                </Label>
                <Input
                  id="keyword"
                  value={primaryKeyword}
                  onChange={(e) => setPrimaryKeyword(e.target.value)}
                  placeholder="ai marketing automation"
                  disabled={loading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="audience" className="text-sm font-medium">
                  Target Audience
                </Label>
                <Input
                  id="audience"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="Small business owners, marketers"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="voice" className="text-sm font-medium">
                Brand Voice
              </Label>
              <Textarea
                id="voice"
                value={brandVoice}
                onChange={(e) => setBrandVoice(e.target.value)}
                placeholder="Friendly, confident and practical. Speak like a knowledgeable friend, avoid jargon, use short punchy sentences."
                className="min-h-24 resize-none"
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cta" className="text-sm font-medium">
                Call-to-Action
              </Label>
              <Input
                id="cta"
                value={cta}
                onChange={(e) => setCta(e.target.value)}
                placeholder="Book a free strategy call"
                disabled={loading}
              />
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Platforms</Label>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS.map((p) => {
                  const active = platforms.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      disabled={loading}
                      onClick={() => togglePlatform(p.id)}
                      className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                        active
                          ? "border-primary bg-primary text-primary-foreground shadow-soft"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="h-12 w-full gap-2 text-base font-medium shadow-card"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {LOADING_STEPS[loadingStep]}
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" /> Generate Content Package
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {loading && (
        <Card className="mt-6 animate-in fade-in slide-in-from-bottom-2 border-primary/20 bg-tint-sky shadow-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="relative">
              <div className="h-10 w-10 rounded-full bg-white shadow-soft" />
              <Loader2 className="absolute inset-0 m-auto h-5 w-5 animate-spin text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{LOADING_STEPS[loadingStep]}</p>
              <p className="text-xs text-muted-foreground">
                This usually takes 30–90 seconds. Hang tight.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {error && !loading && (
        <Card className="mt-6 animate-in fade-in border-destructive/30 bg-destructive/5 shadow-soft">
          <CardContent className="flex items-start gap-3 p-5">
            <AlertTriangle className="mt-0.5 h-5 w-5 text-destructive" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">Generation failed</p>
              <p className="mt-1 text-sm text-muted-foreground">{error}</p>
            </div>
            <Button size="sm" variant="outline" onClick={reset}>
              Dismiss
            </Button>
          </CardContent>
        </Card>
      )}

      {pkg && !loading && (
        <Card className="mt-6 animate-in fade-in slide-in-from-bottom-2 border-border shadow-elevated">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col items-center text-center">
              <div className="rounded-full bg-tint-teal p-3">
                <CheckCircle2 className="h-6 w-6 text-teal" />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-foreground">
                Content package ready
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Your multi-channel content has been generated and is waiting for review.
              </p>
              <Badge className="mt-4 bg-tint-amber text-amber-700 hover:bg-tint-amber border border-amber-200">
                {pkg.status ?? "Queued for Review"}
              </Badge>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button className="gap-2" onClick={() => setModalOpen(true)}>
                  <Eye className="h-4 w-4" /> View Full Package
                </Button>
                <Button variant="outline" className="gap-2" onClick={reset}>
                  <RotateCcw className="h-4 w-4" /> Generate Another
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <FullPackageModal open={modalOpen} onOpenChange={setModalOpen} pkg={pkg} />
    </div>
  );
}
