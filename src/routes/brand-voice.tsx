import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mic2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/brand-voice")({
  head: () => ({
    meta: [
      { title: "Brand Voice — Content Factory" },
      {
        name: "description",
        content:
          "Define your brand's tone, style guardrails and messaging so every generated package sounds like you.",
      },
      { property: "og:title", content: "Brand Voice — Content Factory" },
      {
        property: "og:description",
        content: "Define your brand's tone and messaging guardrails.",
      },
    ],
  }),
  component: BrandVoice,
});

function BrandVoice() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
      <div className="mb-8 flex items-start gap-4">
        <div className="rounded-xl bg-tint-teal p-3 shadow-soft">
          <Mic2 className="h-5 w-5 text-teal" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Brand Voice</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Set the tone once. Every generated package will follow it.
          </p>
        </div>
      </div>

      <Card className="border-border shadow-card">
        <CardContent className="space-y-6 p-6 md:p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Brand Name</Label>
              <Input placeholder="Content Factory" />
            </div>
            <div className="space-y-2">
              <Label>Tone</Label>
              <Input placeholder="Friendly, confident, practical" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Voice Description</Label>
            <Textarea
              className="min-h-32"
              placeholder="We speak like a knowledgeable friend. Short sentences, plain English, occasional wit. Avoid jargon and hype."
            />
          </div>
          <div className="space-y-2">
            <Label>Words to Avoid</Label>
            <Input placeholder="revolutionary, disrupt, synergy" />
          </div>
          <div className="flex justify-end">
            <Button onClick={() => toast.success("Brand voice saved")}>Save changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
