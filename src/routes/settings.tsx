import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Settings as SettingsIcon } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Content Factory" },
      {
        name: "description",
        content:
          "Manage your Content Factory account, workspace and webhook integrations.",
      },
      { property: "og:title", content: "Settings — Content Factory" },
      {
        property: "og:description",
        content: "Manage your account, workspace and webhook integrations.",
      },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
      <div className="mb-8 flex items-start gap-4">
        <div className="rounded-xl bg-tint-indigo p-3 shadow-soft">
          <SettingsIcon className="h-5 w-5 text-indigo-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Workspace, integrations and preferences.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <Card className="border-border shadow-card">
          <CardContent className="space-y-4 p-6">
            <h2 className="text-base font-semibold text-foreground">Account</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Full name</Label>
                <Input defaultValue="Sania A." />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" defaultValue="hello@contentfactory.app" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-card">
          <CardContent className="space-y-4 p-6">
            <h2 className="text-base font-semibold text-foreground">Integrations</h2>
            <div className="space-y-2">
              <Label>n8n webhook URL</Label>
              <Input defaultValue="https://sania001.app.n8n.cloud/webhook/content-factory" />
              <p className="text-xs text-muted-foreground">
                Used to trigger content generation packages.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-card">
          <CardContent className="space-y-4 p-6">
            <h2 className="text-base font-semibold text-foreground">Preferences</h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Email notifications</p>
                <p className="text-xs text-muted-foreground">
                  Get notified when a package is ready for review.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Auto-queue new packages</p>
                <p className="text-xs text-muted-foreground">
                  Send generated content straight to the review queue.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button onClick={() => toast.success("Settings saved")}>Save changes</Button>
        </div>
      </div>
    </div>
  );
}
