import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw, Sparkles, Eye, Inbox, AlertTriangle, Check, Loader2 } from "lucide-react";
import { FullPackageModal } from "@/components/full-package-modal";
import type { ContentPackage } from "@/lib/content-package";

const QUEUE_WEBHOOK_URL = "https://sania001.app.n8n.cloud/webhook/content-queue";
const APPROVE_WEBHOOK_URL = "https://sania001.app.n8n.cloud/webhook/approve-content";

export const Route = createFileRoute("/content-queue")({
  head: () => ({
    meta: [
      { title: "Content Queue — Content Factory" },
      {
        name: "description",
        content:
          "Review, approve and manage generated content packages waiting in your queue.",
      },
      { property: "og:title", content: "Content Queue — Content Factory" },
      {
        property: "og:description",
        content: "Review and manage generated content packages in the queue.",
      },
    ],
  }),
  component: ContentQueue,
});

function statusStyle(status?: string) {
  const s = (status ?? "").toLowerCase();
  if (s.includes("approv") || s.includes("publish"))
    return "bg-tint-emerald text-emerald-700 border-emerald-200";
  if (s.includes("queue") || s.includes("review"))
    return "bg-tint-amber text-amber-700 border-amber-200";
  if (s.includes("draft") || s.includes("progress"))
    return "bg-tint-sky text-primary border-primary/20";
  return "bg-tint-sky text-primary border-primary/20";
}

function formatDate(v?: string) {
  if (!v) return "—";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return v;
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ContentQueue() {
  const [items, setItems] = useState<ContentPackage[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<ContentPackage | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [approvingId, setApprovingId] = useState<string | null>(null);

  const approvePackage = async (pkg: ContentPackage, idx: number) => {
    const key = pkg.request_id ?? `idx-${idx}`;
    setApprovingId(key);
    try {
      const res = await fetch(APPROVE_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ request_id: pkg.request_id }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setItems((prev) =>
        prev
          ? prev.map((p, i) =>
              (p.request_id ?? `idx-${i}`) === key ? { ...p, status: "Approved" } : p,
            )
          : prev,
      );
      toast.success("Package approved");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      toast.error(`Approval failed: ${msg}`);
    } finally {
      setApprovingId(null);
    }
  };

  const fetchQueue = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(QUEUE_WEBHOOK_URL, { method: "GET" });
      if (!res.ok) throw new Error(`Webhook responded with ${res.status}`);
      const contentType = res.headers.get("content-type") ?? "";
      let data: unknown;
      if (contentType.includes("application/json")) data = await res.json();
      else {
        const t = await res.text();
        try {
          data = JSON.parse(t);
        } catch {
          data = [];
        }
      }
      const list: ContentPackage[] = Array.isArray(data)
        ? (data as ContentPackage[])
        : Array.isArray((data as { packages?: unknown })?.packages)
          ? ((data as { packages: ContentPackage[] }).packages)
          : data && typeof data === "object"
            ? [data as ContentPackage]
            : [];
      setItems(list);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      setError(`We couldn't load the queue (${msg}).`);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQueue();
  }, [fetchQueue]);

  const openPackage = (pkg: ContentPackage) => {
    const row = pkg as unknown as Record<string, unknown>;
    const raw = row.full_package_json;

    let packageData: Record<string, unknown> | null = null;

    if (raw !== undefined && raw !== null) {
      try {
        if (typeof raw === "string") {
          // Strip common wrappers like ```json ... ```
          const cleaned = raw
            .trim()
            .replace(/^```(?:json)?\s*/i, "")
            .replace(/\s*```$/i, "")
            .trim();
          packageData = JSON.parse(cleaned) as Record<string, unknown>;
        } else if (typeof raw === "object") {
          packageData = raw as Record<string, unknown>;
        }
      } catch (e) {
        console.error("Failed to parse full_package_json", e);
        toast.error("Could not load package data");
        return;
      }
    }

    // Unwrap common n8n shapes: { json: {...} } or { output: {...} }
    if (packageData) {
      if (!packageData.blog && !packageData.social && !packageData.image_prompts) {
        const inner =
          (packageData.output as Record<string, unknown> | undefined) ??
          (packageData.json as Record<string, unknown> | undefined) ??
          (packageData.data as Record<string, unknown> | undefined);
        if (inner && typeof inner === "object") packageData = inner;
      }
    }

    if (!packageData) {
      // Fall back to row fields
      packageData = {};
    }

    const merged: ContentPackage = {
      ...(packageData as ContentPackage),
      request_id:
        pkg.request_id ?? (packageData.request_id as string | undefined),
      topic: pkg.topic ?? (packageData.topic as string | undefined),
      status: pkg.status ?? (packageData.status as string | undefined),
      generated_at:
        pkg.generated_at ?? (packageData.generated_at as string | undefined),
    };

    setSelected(merged);
    setModalOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Content Queue</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            All your generated content packages in one place.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={fetchQueue} disabled={loading} className="gap-2">
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
          </Button>
          <Button asChild className="gap-2">
            <Link to="/new-generation">
              <Sparkles className="h-4 w-4" /> New Generation
            </Link>
          </Button>
        </div>
      </div>

      <Card className="border-border shadow-card">
        <CardContent className="p-0">
          {loading ? (
            <div className="space-y-3 p-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-4 flex-1" />
                  <Skeleton className="h-6 w-24 rounded-full" />
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-8 w-16 rounded-md" />
                </div>
              ))}
            </div>
          ) : error && !items?.length ? (
            <div className="flex flex-col items-center justify-center gap-3 p-12 text-center">
              <div className="rounded-full bg-destructive/10 p-3">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <p className="text-sm font-medium text-foreground">Couldn't load the queue</p>
              <p className="max-w-sm text-sm text-muted-foreground">{error}</p>
              <Button size="sm" variant="outline" onClick={fetchQueue} className="mt-2 gap-2">
                <RefreshCw className="h-4 w-4" /> Try again
              </Button>
            </div>
          ) : !items || items.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 p-16 text-center">
              <div className="rounded-2xl bg-tint-sky p-4 shadow-soft">
                <Inbox className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="text-base font-semibold text-foreground">
                  No content packages yet
                </p>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                  Generate your first one and it will show up here.
                </p>
              </div>
              <Button asChild className="mt-2 gap-2">
                <Link to="/new-generation">
                  <Sparkles className="h-4 w-4" /> New Generation
                </Link>
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="bg-tint-sky/50 hover:bg-tint-sky/50">
                  <TableHead className="w-[22%]">Topic</TableHead>
                  <TableHead>Blog Title</TableHead>
                  <TableHead className="w-[160px]">Status</TableHead>
                  <TableHead className="w-[160px]">Generated At</TableHead>
                  <TableHead className="w-[220px] text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((pkg, i) => {
                  const key = pkg.request_id ?? `idx-${i}`;
                  const isApproving = approvingId === key;
                  const isApproved = (pkg.status ?? "").toLowerCase().includes("approv");
                  return (
                    <TableRow key={key} className="hover:bg-tint-sky/30">
                      <TableCell className="font-medium text-foreground">
                        {pkg.topic ?? "—"}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        <span className="line-clamp-1">{(pkg as unknown as { blog_title?: string }).blog_title ?? pkg.blog?.title ?? "—"}</span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`${statusStyle(pkg.status)} font-medium`}
                        >
                          {pkg.status ?? "Queued for Review"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDate(pkg.generated_at)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openPackage(pkg)}
                            className="gap-1.5"
                          >
                            <Eye className="h-3.5 w-3.5" /> View
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => approvePackage(pkg, i)}
                            disabled={isApproving || isApproved}
                            className="gap-1.5 bg-emerald-100 text-emerald-700 border border-emerald-200 hover:bg-emerald-200 hover:text-emerald-800 shadow-none disabled:opacity-70"
                          >
                            {isApproving ? (
                              <>
                                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Approving
                              </>
                            ) : isApproved ? (
                              <>
                                <Check className="h-3.5 w-3.5" /> Approved
                              </>
                            ) : (
                              <>
                                <Check className="h-3.5 w-3.5" /> Approve
                              </>
                            )}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <FullPackageModal open={modalOpen} onOpenChange={setModalOpen} pkg={selected} />
    </div>
  );
}
