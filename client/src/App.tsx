import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { EmployerLayout } from "@/components/employer-layout";
import { AdminLayout } from "@/components/admin-layout";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Jobs from "@/pages/jobs";
import JobDetail from "@/pages/job-detail";
import Login from "@/pages/login";
import RegisterSeeker from "@/pages/register-seeker";
import RegisterRecruiter from "@/pages/register-recruiter";
import BrowseCategories from "@/pages/browse-categories";
import BrowseCities from "@/pages/browse-cities";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import EmployerDashboard from "@/pages/employer-dashboard";
import EmployerJobs from "@/pages/employer-jobs";
import EmployerCandidates from "@/pages/employer-candidates";
import EmployerTeam from "@/pages/employer-team";
import EmployerCredits from "@/pages/employer-credits";
import EmployerAnalytics from "@/pages/employer-analytics";
import SeekerDashboard from "@/pages/seeker-dashboard";
import AdminDashboard from "@/pages/admin-dashboard";
import AdminLeads from "@/pages/admin-leads";
import AdminAccounts from "@/pages/admin-accounts";
import AdminStaff from "@/pages/admin-staff";
import AdminStaffSalary from "@/pages/admin-staff-salary";
import AdminPermissions from "@/pages/admin-permissions";
import AdminCandidates from "@/pages/admin-candidates";
import AdminEmployers from "@/pages/admin-employers";
import AdminManagePages from "@/pages/admin-manage-pages";
import AdminPages from "@/pages/admin-pages";
import WhatsAppButton from "@/components/whatsapp-button";

function EmployerRoutes() {
  return (
    <EmployerLayout>
      <Switch>
        <Route path="/employer" component={EmployerDashboard} />
        <Route path="/employer/jobs" component={EmployerJobs} />
        <Route path="/employer/candidates" component={EmployerCandidates} />
        <Route path="/employer/team" component={EmployerTeam} />
        <Route path="/employer/credits" component={EmployerCredits} />
        <Route path="/employer/analytics" component={EmployerAnalytics} />
        <Route path="/employer/:rest*" component={EmployerDashboard} />
      </Switch>
    </EmployerLayout>
  );
}

function AdminRoutes() {
  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/admin/leads" component={AdminLeads} />
        <Route path="/admin/accounts" component={AdminAccounts} />
        <Route path="/admin/staff" component={AdminStaff} />
        <Route path="/admin/salary" component={AdminStaffSalary} />
        <Route path="/admin/permissions" component={AdminPermissions} />
        <Route path="/admin/candidates" component={AdminCandidates} />
        <Route path="/admin/employers" component={AdminEmployers} />
        <Route path="/admin/pages" component={AdminManagePages} />
        <Route path="/admin/analytics" component={AdminPages} />
        <Route path="/admin/jobs" component={AdminPages} />
        <Route path="/admin/blog" component={AdminPages} />
        <Route path="/admin/admin-logs" component={AdminPages} />
        <Route path="/admin/activity-logs" component={AdminPages} />
        <Route path="/admin/emails" component={AdminPages} />
        <Route path="/admin/ca-report" component={AdminPages} />
        <Route path="/admin/projects" component={AdminPages} />
        <Route path="/admin/job-sheet" component={AdminPages} />
        <Route path="/admin/settings" component={AdminPages} />
        <Route path="/admin/:rest*" component={AdminDashboard} />
      </Switch>
    </AdminLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/jobs" component={Jobs} />
      <Route path="/jobs/:id" component={JobDetail} />
      <Route path="/login" component={Login} />
      <Route path="/register/seeker" component={RegisterSeeker} />
      <Route path="/register/recruiter" component={RegisterRecruiter} />
      <Route path="/categories" component={BrowseCategories} />
      <Route path="/cities" component={BrowseCities} />
      <Route path="/about-us" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/dashboard" component={SeekerDashboard} />
      <Route path="/employer/:rest*" component={EmployerRoutes} />
      <Route path="/employer" component={EmployerRoutes} />
      <Route path="/admin/:rest*" component={AdminRoutes} />
      <Route path="/admin" component={AdminRoutes} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <Toaster />
          <Router />
          <WhatsAppButton />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
