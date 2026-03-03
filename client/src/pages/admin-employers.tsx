import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Building2,
  Search,
  Download,
  Eye,
  Pencil,
  Ban,
  CheckCircle,
  Clock,
  Star,
  Shield,
  Crown,
  Briefcase,
  Users,
  IndianRupee,
  Filter,
  MapPin,
  Calendar,
  Phone,
  Mail,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const employerStats = [
  { label: "Total Employers", value: "342", icon: Building2, color: "text-blue-600 dark:text-blue-400" },
  { label: "Active Subscriptions", value: "189", icon: Crown, color: "text-purple-600 dark:text-purple-400" },
  { label: "Pending Approval", value: "24", icon: Clock, color: "text-yellow-600 dark:text-yellow-400" },
  { label: "Revenue This Month", value: "₹4.8L", icon: IndianRupee, color: "text-green-600 dark:text-green-400" },
];

const plans = ["All Plans", "Free", "Silver", "Gold", "Enterprise"];
const statuses = ["All Status", "Approved", "Pending", "Suspended", "Expired"];
const industries = ["All Industries", "IT / Software", "BPO / KPO", "Sales / Marketing", "Manufacturing", "Healthcare", "Education", "FMCG", "Real Estate"];

const initialEmployers = [
  { id: 1, company: "TechStar Solutions", contact: "Rajiv Mehta", phone: "9876500001", email: "rajiv@techstar.in", city: "Mumbai", industry: "IT / Software", plan: "Gold", status: "Approved", jobs: 15, hires: 42, revenue: "₹95,988", joined: "Jan 2025", verified: true },
  { id: 2, company: "QuickHire India", contact: "Sanjay Patel", phone: "9876500002", email: "sanjay@quickhire.in", city: "Delhi NCR", industry: "BPO / KPO", plan: "Silver", status: "Approved", jobs: 8, hires: 23, revenue: "₹35,988", joined: "Mar 2025", verified: true },
  { id: 3, company: "Waasol Energy Pvt Ltd", contact: "Akash Sharma", phone: "9876500003", email: "akash@waasol.com", city: "Pune", industry: "Manufacturing", plan: "Enterprise", status: "Approved", jobs: 22, hires: 68, revenue: "₹2,39,988", joined: "Sep 2024", verified: true },
  { id: 4, company: "UrbanConnect Services", contact: "Priya Nair", phone: "9876500004", email: "priya@urbanconnect.in", city: "Bangalore", industry: "Sales / Marketing", plan: "Free", status: "Pending", jobs: 3, hires: 0, revenue: "₹0", joined: "Feb 2026", verified: false },
  { id: 5, company: "LeadMax Digital Pvt Ltd", contact: "Deepak Jain", phone: "9876500005", email: "deepak@leadmax.in", city: "Hyderabad", industry: "Sales / Marketing", plan: "Gold", status: "Approved", jobs: 12, hires: 31, revenue: "₹95,988", joined: "Jun 2025", verified: true },
  { id: 6, company: "MediCare Solutions", contact: "Dr. Anita Roy", phone: "9876500006", email: "anita@medicare.in", city: "Chennai", industry: "Healthcare", plan: "Silver", status: "Expired", jobs: 5, hires: 12, revenue: "₹17,994", joined: "Nov 2024", verified: true },
  { id: 7, company: "EduBridge Academy", contact: "Raman Gupta", phone: "9876500007", email: "raman@edubridge.in", city: "Jaipur", industry: "Education", plan: "Free", status: "Suspended", jobs: 0, hires: 0, revenue: "₹0", joined: "Aug 2025", verified: false },
  { id: 8, company: "FreshCart India", contact: "Kavya Menon", phone: "9876500008", email: "kavya@freshcart.in", city: "Mumbai", industry: "FMCG", plan: "Gold", status: "Approved", jobs: 18, hires: 55, revenue: "₹95,988", joined: "Apr 2025", verified: true },
];

const planColors: Record<string, string> = {
  "Free": "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  "Silver": "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  "Gold": "bg-amber-100 text-amber-700 dark:bg-amber-800 dark:text-amber-300",
  "Enterprise": "bg-purple-100 text-purple-700 dark:bg-purple-800 dark:text-purple-300",
};

const statusColors: Record<string, string> = {
  "Approved": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  "Pending": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  "Suspended": "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  "Expired": "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300",
};

export default function AdminEmployers() {
  const { toast } = useToast();
  const [searchText, setSearchText] = useState("");
  const [planFilter, setPlanFilter] = useState("All Plans");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [industryFilter, setIndustryFilter] = useState("All Industries");
  const [appliedFilters, setAppliedFilters] = useState({ search: "", plan: "All Plans", status: "All Status", industry: "All Industries" });
  const [employersData, setEmployersData] = useState(initialEmployers);

  const filteredEmployers = useMemo(() => {
    return employersData.filter((emp) => {
      const searchLower = appliedFilters.search.toLowerCase();
      const matchesSearch = !searchLower || emp.company.toLowerCase().includes(searchLower) || emp.contact.toLowerCase().includes(searchLower) || emp.email.toLowerCase().includes(searchLower) || emp.city.toLowerCase().includes(searchLower);
      const matchesPlan = appliedFilters.plan === "All Plans" || emp.plan === appliedFilters.plan;
      const matchesStatus = appliedFilters.status === "All Status" || emp.status === appliedFilters.status;
      const matchesIndustry = appliedFilters.industry === "All Industries" || emp.industry === appliedFilters.industry;
      return matchesSearch && matchesPlan && matchesStatus && matchesIndustry;
    });
  }, [employersData, appliedFilters]);

  const handleSearch = () => {
    setAppliedFilters({ search: searchText, plan: planFilter, status: statusFilter, industry: industryFilter });
  };

  const handleExport = () => {
    const headers = ["ID", "Company", "Contact", "Phone", "Email", "City", "Industry", "Plan", "Status", "Jobs", "Hires", "Revenue", "Joined"];
    const rows = filteredEmployers.map((emp) => [emp.id, emp.company, emp.contact, emp.phone, emp.email, emp.city, emp.industry, emp.plan, emp.status, emp.jobs, emp.hires, emp.revenue, emp.joined]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "employers_report.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Export Complete", description: `Exported ${filteredEmployers.length} employers to CSV` });
  };

  const handleApprove = (empId: number) => {
    setEmployersData((prev) => prev.map((emp) => emp.id === empId ? { ...emp, status: "Approved", verified: true } : emp));
    const emp = employersData.find((e) => e.id === empId);
    toast({ title: "Employer Approved", description: `${emp?.company} has been approved` });
  };

  const handleSuspend = (empId: number) => {
    setEmployersData((prev) => prev.map((emp) => emp.id === empId ? { ...emp, status: "Suspended" } : emp));
    const emp = employersData.find((e) => e.id === empId);
    toast({ title: "Employer Suspended", description: `${emp?.company} has been suspended` });
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 overflow-y-auto h-full">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h1 className="text-xl font-bold" data-testid="text-employers-title">Manage Employers</h1>
          <p className="text-sm text-muted-foreground">Review, approve, and manage employer accounts</p>
        </div>
        <Button variant="default" size="sm" onClick={handleExport} data-testid="button-export-employers">
          <Download className="w-4 h-4 mr-1" /> Export Report
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {employerStats.map((stat) => (
          <Card key={stat.label} className="p-4" data-testid={`card-stat-${stat.label.toLowerCase().replace(/ /g, '-')}`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary" /> Search & Filter Employers
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-3">
          <div>
            <Label className="text-xs mb-1 block">Search</Label>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <Input placeholder="Company, contact, email..." value={searchText} onChange={(e) => setSearchText(e.target.value)} className="pl-8" data-testid="input-search-employer" />
            </div>
          </div>
          <div>
            <Label className="text-xs mb-1 block">Plan</Label>
            <Select value={planFilter} onValueChange={setPlanFilter}>
              <SelectTrigger data-testid="select-plan"><SelectValue /></SelectTrigger>
              <SelectContent>{plans.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs mb-1 block">Status</Label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger data-testid="select-employer-status"><SelectValue /></SelectTrigger>
              <SelectContent>{statuses.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs mb-1 block">Industry</Label>
            <Select value={industryFilter} onValueChange={setIndustryFilter}>
              <SelectTrigger data-testid="select-industry"><SelectValue /></SelectTrigger>
              <SelectContent>{industries.map((i) => <SelectItem key={i} value={i}>{i}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button className="w-full" onClick={handleSearch} data-testid="button-search-employers"><Search className="w-4 h-4 mr-1" /> Search</Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-4 border-b flex items-center justify-between gap-2 flex-wrap">
          <h3 className="font-semibold text-sm flex items-center gap-2"><Building2 className="w-4 h-4 text-primary" /> Employer Accounts</h3>
          <Badge variant="secondary" className="text-xs">Total {filteredEmployers.length} employers</Badge>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8">#</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Industry</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-center">Jobs</TableHead>
                <TableHead className="text-center">Hires</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="w-28">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployers.map((emp) => (
                <TableRow key={emp.id} data-testid={`row-employer-${emp.id}`}>
                  <TableCell className="text-xs text-muted-foreground">{emp.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Building2 className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium flex items-center gap-1">
                          {emp.company}
                          {emp.verified && <Shield className="w-3 h-3 text-blue-500" />}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-xs space-y-0.5">
                      <div className="font-medium">{emp.contact}</div>
                      <div className="flex items-center gap-1 text-muted-foreground"><Phone className="w-3 h-3" /> {emp.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs"><MapPin className="w-3 h-3 inline mr-0.5" />{emp.city}</TableCell>
                  <TableCell><Badge variant="outline" className="text-[10px]">{emp.industry}</Badge></TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${planColors[emp.plan] || ""}`}>
                      {emp.plan === "Enterprise" && <Crown className="w-3 h-3 mr-0.5" />}
                      {emp.plan}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${statusColors[emp.status] || ""}`}>
                      {emp.status === "Approved" && <CheckCircle className="w-3 h-3 mr-0.5" />}
                      {emp.status === "Pending" && <Clock className="w-3 h-3 mr-0.5" />}
                      {emp.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-center text-xs font-medium">{emp.jobs}</TableCell>
                  <TableCell className="text-center text-xs font-medium">{emp.hires}</TableCell>
                  <TableCell className="text-xs font-semibold text-green-600 dark:text-green-400">{emp.revenue}</TableCell>
                  <TableCell className="text-xs text-muted-foreground"><Calendar className="w-3 h-3 inline mr-0.5" />{emp.joined}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => toast({ title: "View Employer", description: `Viewing ${emp.company}` })} data-testid={`button-view-employer-${emp.id}`}><Eye className="w-3.5 h-3.5" /></Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => toast({ title: "Edit Employer", description: `Editing ${emp.company}` })} data-testid={`button-edit-employer-${emp.id}`}><Pencil className="w-3.5 h-3.5" /></Button>
                      {emp.status === "Pending" && (
                        <Button size="sm" variant="default" className="text-xs" onClick={() => handleApprove(emp.id)} data-testid={`button-approve-employer-${emp.id}`}>Approve</Button>
                      )}
                      {emp.status === "Approved" && (
                        <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => handleSuspend(emp.id)} data-testid={`button-suspend-employer-${emp.id}`}><Ban className="w-3.5 h-3.5" /></Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
