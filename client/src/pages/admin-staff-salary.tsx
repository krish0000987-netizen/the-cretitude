import { useState } from "react";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  IndianRupee,
  Download,
  Search,
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  Wallet,
  TrendingUp,
  Users,
  FileText,
  Plus,
  Eye,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const months = ["February 2026", "January 2026", "December 2025", "November 2025", "October 2025"];

const initialStaffSalary = [
  { id: 1, name: "Shabnam Khan", role: "Admin", department: "Recruitment", baseSalary: 25000, incentive: 5000, deductions: 0, bonus: 5000, netSalary: 35000, status: "Paid", paidOn: "01-02-2026", method: "Bank Transfer" },
  { id: 2, name: "Priyanshi Sharma", role: "Manager", department: "Operations", baseSalary: 35000, incentive: 8000, deductions: 2000, bonus: 4000, netSalary: 45000, status: "Paid", paidOn: "01-02-2026", method: "Bank Transfer" },
  { id: 3, name: "Rajesh Kumar", role: "Telecaller", department: "Sales", baseSalary: 15000, incentive: 3000, deductions: 0, bonus: 2000, netSalary: 20000, status: "Paid", paidOn: "01-02-2026", method: "UPI" },
  { id: 4, name: "Amit Verma", role: "HR Executive", department: "HR", baseSalary: 22000, incentive: 4000, deductions: 0, bonus: 2000, netSalary: 28000, status: "Paid", paidOn: "01-02-2026", method: "Bank Transfer" },
  { id: 5, name: "Sneha Patel", role: "Content Writer", department: "Marketing", baseSalary: 18000, incentive: 2000, deductions: 0, bonus: 2000, netSalary: 22000, status: "Pending", paidOn: "-", method: "-" },
  { id: 6, name: "Rohit Gupta", role: "Developer", department: "IT", baseSalary: 45000, incentive: 5000, deductions: 0, bonus: 5000, netSalary: 55000, status: "Paid", paidOn: "01-02-2026", method: "Bank Transfer" },
];

const paymentHistory = [
  { month: "Feb 2026", totalPaid: "₹2,05,000", pending: "₹0", headcount: 6, status: "Completed", processedBy: "Super Admin", date: "01-02-2026" },
  { month: "Jan 2026", totalPaid: "₹2,05,000", pending: "₹0", headcount: 6, status: "Completed", processedBy: "Super Admin", date: "01-01-2026" },
  { month: "Dec 2025", totalPaid: "₹1,85,000", pending: "₹0", headcount: 5, status: "Completed", processedBy: "Super Admin", date: "01-12-2025" },
  { month: "Nov 2025", totalPaid: "₹1,65,000", pending: "₹20,000", headcount: 5, status: "Partial", processedBy: "Priyanshi", date: "01-11-2025" },
  { month: "Oct 2025", totalPaid: "₹1,85,000", pending: "₹0", headcount: 5, status: "Completed", processedBy: "Super Admin", date: "01-10-2025" },
];

export default function AdminStaffSalary() {
  const { toast } = useToast();
  const [selectedMonth, setSelectedMonth] = useState("February 2026");
  const [staffSalary, setStaffSalary] = useState(initialStaffSalary);

  const salaryOverview = [
    { label: "Total Salary Budget", value: `₹${staffSalary.reduce((s, r) => s + r.netSalary, 0).toLocaleString()}/mo`, icon: Wallet, color: "text-blue-600 dark:text-blue-400" },
    { label: "Paid This Month", value: `₹${staffSalary.filter(s => s.status === "Paid").reduce((sum, r) => sum + r.netSalary, 0).toLocaleString()}`, icon: CheckCircle, color: "text-green-600 dark:text-green-400" },
    { label: "Pending Payments", value: `₹${staffSalary.filter(s => s.status === "Pending").reduce((sum, r) => sum + r.netSalary, 0).toLocaleString()}`, icon: Clock, color: "text-yellow-600 dark:text-yellow-400" },
    { label: "Annual Cost (FY)", value: `₹${(staffSalary.reduce((s, r) => s + r.netSalary, 0) * 12).toLocaleString()}`, icon: TrendingUp, color: "text-purple-600 dark:text-purple-400" },
  ];

  const handleExport = () => {
    const headers = ["ID", "Name", "Role", "Department", "Base Salary", "Incentive", "Bonus", "Deductions", "Net Salary", "Status", "Paid On", "Method"];
    const rows = staffSalary.map(s => [s.id, s.name, s.role, s.department, s.baseSalary, s.incentive, s.bonus, s.deductions, s.netSalary, s.status, s.paidOn, s.method]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `salary_${selectedMonth.replace(/ /g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Export successful", description: `Salary data for ${selectedMonth} downloaded` });
  };

  const handleProcessSalary = () => {
    toast({ title: "Processing salary", description: `Processing salary for ${selectedMonth}` });
  };

  const handlePay = (id: number) => {
    setStaffSalary(staffSalary.map(s => {
      if (s.id === id) {
        const today = new Date();
        const dateStr = `${String(today.getDate()).padStart(2, '0')}-${String(today.getMonth() + 1).padStart(2, '0')}-${today.getFullYear()}`;
        return { ...s, status: "Paid", paidOn: dateStr, method: "Bank Transfer" };
      }
      return s;
    }));
    const staff = staffSalary.find(s => s.id === id);
    toast({ title: "Salary paid", description: `${staff?.name}'s salary has been marked as Paid` });
  };

  const handleViewSalary = (s: typeof staffSalary[0]) => {
    toast({
      title: `Salary details: ${s.name}`,
      description: `Base: ₹${s.baseSalary.toLocaleString()} | Incentive: ₹${s.incentive.toLocaleString()} | Bonus: ₹${s.bonus.toLocaleString()} | Deductions: ₹${s.deductions.toLocaleString()} | Net: ₹${s.netSalary.toLocaleString()} | Status: ${s.status}`,
    });
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 overflow-y-auto h-full">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h1 className="text-xl font-bold" data-testid="text-salary-title">Staff Salary Management</h1>
          <p className="text-sm text-muted-foreground">Process salaries, track payments, and manage compensation</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-44" data-testid="select-salary-month"><SelectValue /></SelectTrigger>
            <SelectContent>{months.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
          </Select>
          <Button variant="outline" size="sm" data-testid="button-export-salary" onClick={handleExport}>
            <Download className="w-4 h-4 mr-1" /> Export
          </Button>
          <Button size="sm" data-testid="button-process-salary" onClick={handleProcessSalary}>
            <IndianRupee className="w-4 h-4 mr-1" /> Process Salary
          </Button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {salaryOverview.map((stat) => (
          <Card key={stat.label} className="p-4" data-testid={`card-${stat.label.toLowerCase().replace(/ /g, '-')}`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-lg font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="p-4 border-b flex items-center justify-between gap-2 flex-wrap">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-primary" /> Individual Salary Breakdown — {selectedMonth}
          </h3>
          <Badge variant="secondary" className="text-xs">{staffSalary.length} staff members</Badge>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Staff Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead className="text-right">Base Salary</TableHead>
                <TableHead className="text-right">Incentive</TableHead>
                <TableHead className="text-right">Bonus</TableHead>
                <TableHead className="text-right">Deductions</TableHead>
                <TableHead className="text-right">Net Salary</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Paid On</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="w-16">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {staffSalary.map((s) => (
                <TableRow key={s.id} data-testid={`row-salary-${s.id}`}>
                  <TableCell className="text-xs">{s.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-[10px] font-semibold text-primary">{s.name.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                      <span className="text-sm font-medium">{s.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs">{s.role}</TableCell>
                  <TableCell><Badge variant="outline" className="text-[10px]">{s.department}</Badge></TableCell>
                  <TableCell className="text-right text-xs">₹{s.baseSalary.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-xs text-green-600 dark:text-green-400">+₹{s.incentive.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-xs text-blue-600 dark:text-blue-400">+₹{s.bonus.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-xs text-red-600 dark:text-red-400">{s.deductions > 0 ? `-₹${s.deductions.toLocaleString()}` : "₹0"}</TableCell>
                  <TableCell className="text-right text-sm font-bold">₹{s.netSalary.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={s.status === "Paid" ? "secondary" : "outline"} className="text-xs">
                      {s.status === "Paid" ? <CheckCircle className="w-3 h-3 mr-0.5 text-green-600" /> : <Clock className="w-3 h-3 mr-0.5 text-yellow-600" />}
                      {s.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{s.paidOn}</TableCell>
                  <TableCell className="text-xs">{s.method}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" className="h-7 w-7" data-testid={`button-view-salary-${s.id}`} onClick={() => handleViewSalary(s)}><Eye className="w-3.5 h-3.5" /></Button>
                      {s.status === "Pending" && (
                        <Button size="sm" variant="default" className="text-xs" data-testid={`button-pay-salary-${s.id}`} onClick={() => handlePay(s.id)}>Pay</Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="bg-muted/30 font-semibold">
                <TableCell colSpan={4} className="text-sm">Total</TableCell>
                <TableCell className="text-right text-xs">₹{staffSalary.reduce((s, r) => s + r.baseSalary, 0).toLocaleString()}</TableCell>
                <TableCell className="text-right text-xs text-green-600">+₹{staffSalary.reduce((s, r) => s + r.incentive, 0).toLocaleString()}</TableCell>
                <TableCell className="text-right text-xs text-blue-600">+₹{staffSalary.reduce((s, r) => s + r.bonus, 0).toLocaleString()}</TableCell>
                <TableCell className="text-right text-xs text-red-600">-₹{staffSalary.reduce((s, r) => s + r.deductions, 0).toLocaleString()}</TableCell>
                <TableCell className="text-right text-sm">₹{staffSalary.reduce((s, r) => s + r.netSalary, 0).toLocaleString()}</TableCell>
                <TableCell colSpan={4} />
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </Card>

      <Card>
        <div className="p-4 border-b flex items-center justify-between gap-2">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" /> Monthly Payment History
          </h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Month</TableHead>
              <TableHead>Headcount</TableHead>
              <TableHead>Total Paid</TableHead>
              <TableHead>Pending</TableHead>
              <TableHead>Processed By</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paymentHistory.map((row) => (
              <TableRow key={row.month} data-testid={`row-history-${row.month.toLowerCase().replace(/ /g, '-')}`}>
                <TableCell className="font-medium text-sm">{row.month}</TableCell>
                <TableCell className="text-sm">{row.headcount}</TableCell>
                <TableCell className="text-sm font-medium text-green-600 dark:text-green-400">{row.totalPaid}</TableCell>
                <TableCell className={`text-sm ${row.pending !== "₹0" ? "text-red-600 dark:text-red-400 font-medium" : ""}`}>{row.pending}</TableCell>
                <TableCell className="text-xs">{row.processedBy}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{row.date}</TableCell>
                <TableCell>
                  <Badge variant={row.status === "Completed" ? "secondary" : "outline"} className="text-xs">
                    {row.status === "Completed" ? <CheckCircle className="w-3 h-3 mr-0.5 text-green-600" /> : <AlertCircle className="w-3 h-3 mr-0.5 text-yellow-600" />}
                    {row.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
