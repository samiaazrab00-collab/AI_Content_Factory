import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ListChecks, Zap, TrendingUp, ArrowRight, FileText, Share2 } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Content Factory" },
      {
        name: "description",
        content:
          "Your Content Factory dashboard: track content packages, queue status and generation activity at a glance.",
      },
      { property: "og:title", content: "Dashboard — Content Factory" },
      {
        property: "og:description",
        content: "Track content packages, queue status and AI generation activity.",
      },
    ],
  }),
  component: Dashboard,
});

const stats = [
  { label: "Packages this month", value: "128", delta: "+24%", icon: Sparkles },
  { label: "Queued for review", value: "12", delta: "+3", icon: ListChecks },
  { label: "Avg. generation time", value: "42s", delta: "-8s", icon: Zap },
  { label: "Approval rate", value: "94%", delta: "+2%", icon: TrendingUp },
];

function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 md:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            An overview of your content pipeline and generation activity.
          </p>
        </div>
        <Button asChild size="lg" className="gap-2 shadow-card">
          <Link to="/new-generation">
            <Sparkles className="h-4 w-4" /> Create Content Package
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card
            key={s.label}
            className="border-transparent bg-stat-card text-white shadow-soft transition-all hover:shadow-card"
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="rounded-lg bg-white/20 p-2 shadow-soft">
                  <s.icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-xs font-medium text-white/80">{s.delta}</span>
              </div>
              <p className="mt-4 text-2xl font-bold text-white">{s.value}</p>
              <p className="mt-1 text-xs text-white/80">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="border-border shadow-card lg:col-span-2">
          <CardContent className="p-6">
            <h3 className="text-base font-semibold text-foreground">Quick actions</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Jump straight into the most common workflows.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                to="/new-generation"
                className="group flex items-center justify-between rounded-xl border border-border bg-tint-sky p-4 transition-all hover:shadow-card"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-white p-2 shadow-soft">
                    <FileText className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">New Generation</p>
                    <p className="text-xs text-muted-foreground">Draft a full package</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/content-queue"
                className="group flex items-center justify-between rounded-xl border border-border bg-tint-teal p-4 transition-all hover:shadow-card"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-white p-2 shadow-soft">
                    <Share2 className="h-4 w-4 text-teal" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Review Queue</p>
                    <p className="text-xs text-muted-foreground">Approve pending content</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="border-transparent bg-gradient-to-br from-[#219ebc] to-[#00b4d8] text-white shadow-card">
          <CardContent className="p-6">
            <Sparkles className="h-6 w-6 opacity-90" />
            <h3 className="mt-3 text-lg font-semibold">Ready to publish faster?</h3>
            <p className="mt-1 text-sm text-white/85">
              Turn one idea into blog, social and image prompts in under a minute.
            </p>
            <Button
              asChild
              variant="secondary"
              className="mt-4 bg-white text-primary hover:bg-white/90"
            >
              <Link to="/new-generation">
                Start now <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
