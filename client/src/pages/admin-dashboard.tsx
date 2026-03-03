import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Users,
  Briefcase,
  Building2,
  IndianRupee,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  FileText,
  AlertTriangle,
  Activity,
  Eye,
} from "lucide-react";

const adminStats = [
  { label: "Total Users", value: "12,450", icon: Users, change: "+2.3%", color: "text-blue-600 dark:text-blue-400" },
  { label: "Total Employers", value: "342", icon: Building2, change: "+5.1%", color: "text-purple-600 dark:text-purple-400" },
  { label: "Total Jobs", value: "1,850", icon: Briefcase, change: "+8.7%", color: "text-green-600 dark:text-green-400" },
  { label: "Revenue (MTD)", value: "₹4.8L", icon: IndianRupee, change: "+12.4%", color: "text-orange-600 dark:text-orange-400" },
  { label: "Active Subs", value: "189", icon: TrendingUp, change: "+3.2%", color: "text-teal-600 dark:text-teal-400" },
  { label: "Pending KYC", value: "24", icon: Clock, change: "-5", color: "text-yellow-600 dark:text-yellow-400" },
];

const recentEmployers = [
  { name: "TechStar Solutions", plan: "Gold", jobs: 15, status: "approved", revenue: "₹7,999" },
  { name: "QuickHire India", plan: "Silver", jobs: 8, status: "approved", revenue: "₹2,999" },
  { name: "Waasol Energy", plan: "Enterprise", jobs: 22, status: "approved", revenue: "₹19,999" },
  { name: "UrbanConnect", plan: "Free", jobs: 3, status: "pending", revenue: "₹0" },
  { name: "LeadMax Digital", plan: "Gold", jobs: 12, status: "approved", revenue: "₹7,999" },
];

const pendingJobs = [
  { title: "Telecalling Executive", company: "QuickHire India", posted: "2h ago" },
  { title: "HR Manager", company: "TechStar Solutions", posted: "4h ago" },
  { title: "Solar Sales Representative", company: "Waasol Energy", posted: "6h ago" },
  { title: "Digital Marketing Intern", company: "LeadMax Digital", posted: "8h ago" },
];

const cityData = [
  { city: "Mumbai", jobs: 342, candidates: 4200, conversion: "12%" },
  { city: "Delhi NCR", jobs: 285, candidates: 3800, conversion: "10%" },
  { city: "Bangalore", jobs: 198, candidates: 2900, conversion: "15%" },
  { city: "Pune", jobs: 156, candidates: 2100, conversion: "11%" },
  { city: "Hyderabad", jobs: 134, candidates: 1800, conversion: "9%" },
];

const recentActivity = [
  { action: "New employer registered", detail: "UrbanConnect Pvt Ltd", time: "2 min ago", type: "info" },
  { action: "Job approved", detail: "Senior Developer - TechStar", time: "15 min ago", type: "success" },
  { action: "KYC submitted", detail: "Rajesh Kumar - Job Seeker", time: "30 min ago", type: "warning" },
  { action: "Payment received", detail: "₹7,999 - Gold Plan", time: "1h ago", type: "success" },
  { action: "Job reported", detail: "Suspicious listing flagged", time: "2h ago", type: "danger" },
];

export default function AdminDashboard() {
  return (
    <div className="p-4 sm:p-6 space-y-6 overflow-y-auto h-full">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" data-testid="text-admin-title">Owner Dashboard</h1>
          <p className="text-sm text-muted-foreground">Platform overview and management</p>
        </div>
        <Badge variant="destructive" className="text-xs">
          <Shield className="w-3 h-3 mr-1" /> Super Admin
        </Badge>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {adminStats.map((stat) => (
          <Card key={stat.label} className="p-4" data-testid={`card-admin-${stat.label.toLowerCase().replace(/ /g, '-')}`}>
            <div className="flex items-center justify-between gap-1 mb-2">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <Badge variant="secondary" className="text-xs text-green-700 dark:text-green-300">{stat.change}</Badge>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Tabs defaultValue="employers">
            <TabsList>
              <TabsTrigger value="employers" data-testid="tab-employers">Employers</TabsTrigger>
              <TabsTrigger value="jobs" data-testid="tab-job-moderation">Job Moderation</TabsTrigger>
              <TabsTrigger value="kyc" data-testid="tab-kyc">KYC Pending</TabsTrigger>
            </TabsList>

            <TabsContent value="employers" className="mt-4">
              <Card>
                <div className="p-4 border-b flex items-center justify-between">
                  <h3 className="font-semibold text-sm">Recent Employers</h3>
                  <Button variant="outline" size="sm" className="text-xs" data-testid="button-view-all-employers">View All</Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Company</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead className="text-center">Jobs</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead className="w-24">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentEmployers.map((emp) => (
                      <TableRow key={emp.name} data-testid={`row-employer-${emp.name.toLowerCase().replace(/ /g, '-')}`}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
                              <Building2 className="w-4 h-4 text-primary" />
                            </div>
                            <span className="text-sm font-medium">{emp.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">{emp.plan}</Badge>
                        </TableCell>
                        <TableCell className="text-center text-sm">{emp.jobs}</TableCell>
                        <TableCell>
                          <Badge
                            variant={emp.status === "approved" ? "secondary" : "outline"}
                            className="text-xs capitalize"
                          >
                            {emp.status === "approved" ? (
                              <CheckCircle className="w-3 h-3 mr-0.5 text-green-600" />
                            ) : (
                              <Clock className="w-3 h-3 mr-0.5 text-yellow-600" />
                            )}
                            {emp.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm font-medium">{emp.revenue}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {emp.status === "pending" && (
                              <Button size="sm" variant="default" className="text-xs h-7" data-testid={`button-approve-employer-${emp.name.toLowerCase().replace(/ /g, '-')}`}>Approve</Button>
                            )}
                            <Button size="icon" variant="ghost" data-testid={`button-view-employer-${emp.name.toLowerCase().replace(/ /g, '-')}`}>
                              <Eye className="w-3 h-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="jobs" className="mt-4">
              <Card>
                <div className="p-4 border-b">
                  <h3 className="font-semibold text-sm">Jobs Pending Approval</h3>
                </div>
                <div className="divide-y">
                  {pendingJobs.map((job) => (
                    <div key={job.title} className="p-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-md bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                          <AlertTriangle className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{job.title}</p>
                          <p className="text-xs text-muted-foreground">{job.company} - {job.posted}</p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="default" className="text-xs h-7" data-testid={`button-approve-job-${job.title.toLowerCase().replace(/ /g, '-')}`}>
                          <CheckCircle className="w-3 h-3 mr-1" /> Approve
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs h-7" data-testid={`button-reject-job-${job.title.toLowerCase().replace(/ /g, '-')}`}>
                          <XCircle className="w-3 h-3 mr-1" /> Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="kyc" className="mt-4">
              <Card className="p-8 text-center">
                <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <h3 className="font-semibold">24 KYC Verifications Pending</h3>
                <p className="text-sm text-muted-foreground mt-1">Review document uploads and approve user verifications</p>
                <Button className="mt-4" data-testid="button-review-kyc">Start Reviewing</Button>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-4">
          <Card className="p-4">
            <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" /> Recent Activity
            </h3>
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                    item.type === "success" ? "bg-green-500" :
                    item.type === "warning" ? "bg-yellow-500" :
                    item.type === "danger" ? "bg-red-500" : "bg-blue-500"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium">{item.action}</p>
                    <p className="text-[10px] text-muted-foreground">{item.detail}</p>
                    <p className="text-[10px] text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="font-semibold text-sm mb-3">City-wise Overview</h3>
            <div className="space-y-2">
              {cityData.slice(0, 4).map((c) => (
                <div key={c.city} className="flex items-center justify-between text-xs">
                  <span className="font-medium">{c.city}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{c.jobs} jobs</span>
                    <Badge variant="secondary" className="text-[10px]">{c.conversion}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
