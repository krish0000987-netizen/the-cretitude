import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Home,
  Briefcase,
  Users,
  Database,
  CreditCard,
  BarChart3,
  Settings,
  Shield,
  UserPlus,
  Building2,
  FileText,
  Zap,
} from "lucide-react";
import { Link, useLocation } from "wouter";

const mainMenuItems = [
  { title: "Dashboard", url: "/employer", icon: Home },
  { title: "Jobs", url: "/employer/jobs", icon: Briefcase },
  { title: "Candidates", url: "/employer/candidates", icon: Users },
  { title: "Team", url: "/employer/team", icon: UserPlus },
  { title: "Credits", url: "/employer/credits", icon: CreditCard },
  { title: "Analytics", url: "/employer/analytics", icon: BarChart3 },
];

const adminMenuItems = [
  { title: "Owner Admin", url: "/admin", icon: Shield },
];

const settingsItems = [
  { title: "Settings", url: "/employer/settings", icon: Settings },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center justify-center w-9 h-9 rounded-md bg-primary">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight leading-none">THE CRETITUDE</h1>
            <p className="text-[10px] text-muted-foreground leading-none mt-0.5">AI Job Portal</p>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Recruitment</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild data-active={location === item.url} data-testid={`nav-${item.title.toLowerCase()}`}>
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Administration</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild data-active={location === item.url} data-testid={`nav-${item.title.toLowerCase().replace(' ', '-')}`}>
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild data-active={location === item.url} data-testid={`nav-${item.title.toLowerCase()}`}>
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-3">
        <div className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
          <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-semibold text-primary-foreground">
            TC
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium truncate">The Cretitude</p>
            <p className="text-[10px] text-muted-foreground">Enterprise Plan</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
