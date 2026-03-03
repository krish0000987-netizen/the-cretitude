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
  Users,
  BarChart3,
  FileText,
  Briefcase,
  Database,
  Building2,
  BookOpen,
  Wallet,
  UserCog,
  IndianRupee,
  Shield,
  ClipboardList,
  FolderKanban,
  ListChecks,
  ScrollText,
  Activity,
  Mail,
  Settings,
  Zap,
} from "lucide-react";
import { Link, useLocation } from "wouter";

const mainMenuItems = [
  { title: "Dashboard", url: "/admin", icon: Home },
  { title: "Leads / Appointments", url: "/admin/leads", icon: Users },
  { title: "Site Analytics", url: "/admin/analytics", icon: BarChart3 },
];

const managementItems = [
  { title: "Jobs Management", url: "/admin/jobs", icon: Briefcase },
  { title: "Candidates Database", url: "/admin/candidates", icon: Database },
  { title: "Manage Employers", url: "/admin/employers", icon: Building2 },
  { title: "Manage Pages", url: "/admin/pages", icon: FileText },
  { title: "Manage Blog", url: "/admin/blog", icon: BookOpen },
  { title: "Manage Accounts", url: "/admin/accounts", icon: Wallet },
];

const staffItems = [
  { title: "Staff / Admins", url: "/admin/staff", icon: UserCog },
  { title: "Staff Salary", url: "/admin/salary", icon: IndianRupee },
  { title: "Staff Permissions", url: "/admin/permissions", icon: Shield },
];

const reportItems = [
  { title: "CA Report", url: "/admin/ca-report", icon: ClipboardList },
  { title: "Project Management", url: "/admin/projects", icon: FolderKanban },
  { title: "Job Sheet", url: "/admin/job-sheet", icon: ListChecks },
];

const systemItems = [
  { title: "Admin Logs", url: "/admin/admin-logs", icon: ScrollText },
  { title: "Activity Logs", url: "/admin/activity-logs", icon: Activity },
  { title: "Manage Emails", url: "/admin/emails", icon: Mail },
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const [location] = useLocation();

  const renderItems = (items: typeof mainMenuItems) => (
    <SidebarMenu>
      {items.map((item) => (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton
            asChild
            data-active={location === item.url}
            data-testid={`admin-nav-${item.title.toLowerCase().replace(/[\s\/]/g, '-')}`}
          >
            <Link href={item.url}>
              <item.icon className="w-4 h-4" />
              <span>{item.title}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center justify-center w-9 h-9 rounded-md bg-primary">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight leading-none">THE CRETITUDE</h1>
            <p className="text-[10px] text-muted-foreground leading-none mt-0.5">Owner Admin</p>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            {renderItems(mainMenuItems)}
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            {renderItems(managementItems)}
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Staff</SidebarGroupLabel>
          <SidebarGroupContent>
            {renderItems(staffItems)}
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Reports</SidebarGroupLabel>
          <SidebarGroupContent>
            {renderItems(reportItems)}
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>System</SidebarGroupLabel>
          <SidebarGroupContent>
            {renderItems(systemItems)}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-3">
        <div className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
          <div className="w-7 h-7 rounded-full bg-destructive flex items-center justify-center text-xs font-semibold text-destructive-foreground">
            SA
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium truncate">Super Admin</p>
            <p className="text-[10px] text-muted-foreground">Owner Access</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
