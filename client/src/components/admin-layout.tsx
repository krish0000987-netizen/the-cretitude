import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin-sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useTheme } from "@/components/theme-provider";
import {
  Sun,
  Moon,
  Search,
  Bell,
  Shield,
} from "lucide-react";

const sidebarStyle = {
  "--sidebar-width": "16rem",
  "--sidebar-width-icon": "3rem",
};

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AdminSidebar />
        <div className="flex flex-col flex-1 min-w-0">
          <header className="flex items-center justify-between gap-2 p-2 border-b h-14 flex-shrink-0">
            <div className="flex items-center gap-2">
              <SidebarTrigger data-testid="button-admin-sidebar-toggle" />
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search admin..."
                  className="pl-9 w-64"
                  data-testid="input-admin-search"
                />
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Badge variant="destructive" className="text-xs hidden sm:flex">
                <Shield className="w-3 h-3 mr-1" /> Owner Panel
              </Badge>
              <Button size="icon" variant="ghost" data-testid="button-admin-notifications">
                <Bell className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" onClick={toggleTheme} data-testid="button-admin-theme-toggle">
                {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </Button>
              <Avatar className="w-8 h-8 cursor-pointer">
                <AvatarFallback className="text-xs bg-destructive text-destructive-foreground">SA</AvatarFallback>
              </Avatar>
            </div>
          </header>
          <main className="flex-1 overflow-hidden">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
