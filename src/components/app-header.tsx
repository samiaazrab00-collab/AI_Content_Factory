import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Link } from "@tanstack/react-router";
import { Plus, Bell } from "lucide-react";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md md:px-6">
      <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
      <div className="hidden md:block">
        <p className="text-sm font-medium text-foreground">Welcome back 👋</p>
        <p className="text-xs text-muted-foreground">Let's create something great today.</p>
      </div>
      <div className="ml-auto flex items-center gap-2 md:gap-3">
        <Button asChild variant="default" className="gap-1.5 shadow-soft">
          <Link to="/new-generation">
            <Plus className="h-4 w-4" /> New Content
          </Link>
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Bell className="h-4 w-4" />
        </Button>
        <Avatar className="h-9 w-9 border border-border">
          <AvatarFallback className="bg-gradient-to-br from-primary to-teal text-xs font-semibold text-white">
            SA
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
