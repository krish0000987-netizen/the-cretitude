import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  UserCog,
  Plus,
  Search,
  Shield,
  Mail,
  Phone,
  Eye,
  Pencil,
  Trash2,
  CheckCircle,
  Clock,
  Star,
  Users,
  Download,
  MapPin,
  Calendar,
  Save,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const initialStaffMembers = [
  { id: 1, name: "Shabnam Khan", email: "shabnam@thecretitude.com", phone: "9876543001", role: "Admin", department: "Recruitment", status: "Active", salary: "₹35,000", performance: 92, permissions: "Full Access", joinDate: "Mar 2024", city: "Mumbai" },
  { id: 2, name: "Priyanshi Sharma", email: "priyanshi@thecretitude.com", phone: "9876543002", role: "Manager", department: "Operations", status: "Active", salary: "₹45,000", performance: 88, permissions: "Management", joinDate: "Jun 2024", city: "Delhi" },
  { id: 3, name: "Rajesh Kumar", email: "rajesh@thecretitude.com", phone: "9876543003", role: "Telecaller", department: "Sales", status: "Active", salary: "₹20,000", performance: 76, permissions: "Limited", joinDate: "Sep 2024", city: "Pune" },
  { id: 4, name: "Amit Verma", email: "amit@thecretitude.com", phone: "9876543004", role: "HR Executive", department: "HR", status: "Active", salary: "₹28,000", performance: 85, permissions: "HR Access", joinDate: "Nov 2024", city: "Bangalore" },
  { id: 5, name: "Sneha Patel", email: "sneha@thecretitude.com", phone: "9876543005", role: "Content Writer", department: "Marketing", status: "On Leave", salary: "₹22,000", performance: 90, permissions: "Limited", joinDate: "Jan 2025", city: "Ahmedabad" },
  { id: 6, name: "Rohit Gupta", email: "rohit@thecretitude.com", phone: "9876543006", role: "Developer", department: "IT", status: "Active", salary: "₹55,000", performance: 95, permissions: "Tech Access", joinDate: "Feb 2025", city: "Mumbai" },
];

const departments = ["Recruitment", "Operations", "Sales", "HR", "Marketing", "IT", "Finance", "Customer Support"];
const roles = ["Admin", "Manager", "Telecaller", "HR Executive", "Content Writer", "Developer", "Team Lead", "Intern"];

export default function AdminStaff() {
  const { toast } = useToast();
  const [addOpen, setAddOpen] = useState(false);
  const [staffMembers, setStaffMembers] = useState(initialStaffMembers);
  const [searchText, setSearchText] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formCity, setFormCity] = useState("");
  const [formDepartment, setFormDepartment] = useState("");
  const [formRole, setFormRole] = useState("");
  const [formSalary, setFormSalary] = useState("");
  const [formJoinDate, setFormJoinDate] = useState("");
  const [formPermission, setFormPermission] = useState("Limited");
  const [formPassword, setFormPassword] = useState("");
  const [formNotes, setFormNotes] = useState("");

  const filteredStaff = staffMembers.filter((staff) => {
    const matchesSearch = searchText === "" || 
      staff.name.toLowerCase().includes(searchText.toLowerCase()) ||
      staff.email.toLowerCase().includes(searchText.toLowerCase()) ||
      staff.phone.includes(searchText);
    const matchesDept = departmentFilter === "All Departments" || staff.department === departmentFilter;
    const matchesRole = roleFilter === "All Roles" || staff.role === roleFilter;
    const matchesStatus = statusFilter === "All Status" || staff.status === statusFilter;
    return matchesSearch && matchesDept && matchesRole && matchesStatus;
  });

  const staffStats = [
    { label: "Total Staff", value: staffMembers.length.toString(), icon: Users, color: "text-blue-600 dark:text-blue-400" },
    { label: "Active", value: staffMembers.filter(s => s.status === "Active").length.toString(), icon: CheckCircle, color: "text-green-600 dark:text-green-400" },
    { label: "On Leave", value: staffMembers.filter(s => s.status === "On Leave").length.toString(), icon: Clock, color: "text-yellow-600 dark:text-yellow-400" },
    { label: "Avg Performance", value: (staffMembers.reduce((sum, s) => sum + s.performance, 0) / staffMembers.length).toFixed(1) + "%", icon: Star, color: "text-purple-600 dark:text-purple-400" },
  ];

  const handleExport = () => {
    const headers = ["ID", "Name", "Email", "Phone", "Role", "Department", "Status", "Salary", "Performance", "Permissions", "Join Date", "City"];
    const rows = staffMembers.map(s => [s.id, s.name, s.email, s.phone, s.role, s.department, s.status, s.salary, s.performance, s.permissions, s.joinDate, s.city]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "staff_export.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Export successful", description: "Staff data downloaded as CSV" });
  };

  const resetForm = () => {
    setFormName("");
    setFormEmail("");
    setFormPhone("");
    setFormCity("");
    setFormDepartment("");
    setFormRole("");
    setFormSalary("");
    setFormJoinDate("");
    setFormPermission("Limited");
    setFormPassword("");
    setFormNotes("");
  };

  const handleAddStaff = () => {
    if (!formName || !formEmail || !formPhone || !formDepartment || !formRole || !formPassword) {
      toast({ title: "Validation error", description: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    const newId = Math.max(...staffMembers.map(s => s.id), 0) + 1;
    const salaryNum = parseInt(formSalary) || 0;
    const newStaff = {
      id: newId,
      name: formName,
      email: formEmail,
      phone: formPhone,
      role: formRole,
      department: formDepartment,
      status: "Active",
      salary: `₹${salaryNum.toLocaleString()}`,
      performance: 0,
      permissions: formPermission,
      joinDate: formJoinDate ? new Date(formJoinDate).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      city: formCity || "N/A",
    };
    setStaffMembers([...staffMembers, newStaff]);
    resetForm();
    setAddOpen(false);
    toast({ title: "Staff member added", description: `${formName} has been added successfully` });
  };

  const handleDelete = (staff: typeof staffMembers[0]) => {
    setStaffMembers(staffMembers.filter(s => s.id !== staff.id));
    toast({ title: "Staff removed", description: `${staff.name} has been removed` });
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 overflow-y-auto h-full">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h1 className="text-xl font-bold" data-testid="text-staff-title">Staff / Admins</h1>
          <p className="text-sm text-muted-foreground">Add, manage, and track staff members</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" data-testid="button-export-staff" onClick={handleExport}>
            <Download className="w-4 h-4 mr-1" /> Export
          </Button>
          <Dialog open={addOpen} onOpenChange={(open) => { setAddOpen(open); if (!open) resetForm(); }}>
            <DialogTrigger asChild>
              <Button data-testid="button-add-staff">
                <Plus className="w-4 h-4 mr-1" /> Add Staff Member
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <UserCog className="w-5 h-5 text-primary" /> Add New Staff Member
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs font-medium">Full Name *</Label>
                    <Input placeholder="Enter full name" value={formName} onChange={(e) => setFormName(e.target.value)} data-testid="input-staff-name" />
                  </div>
                  <div>
                    <Label className="text-xs font-medium">Email Address *</Label>
                    <Input type="email" placeholder="name@thecretitude.com" value={formEmail} onChange={(e) => setFormEmail(e.target.value)} data-testid="input-staff-email" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs font-medium">Phone Number *</Label>
                    <Input placeholder="+91 XXXXXXXXXX" value={formPhone} onChange={(e) => setFormPhone(e.target.value)} data-testid="input-staff-phone" />
                  </div>
                  <div>
                    <Label className="text-xs font-medium">City</Label>
                    <Input placeholder="Enter city" value={formCity} onChange={(e) => setFormCity(e.target.value)} data-testid="input-staff-city" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs font-medium">Department *</Label>
                    <Select value={formDepartment} onValueChange={setFormDepartment}>
                      <SelectTrigger data-testid="select-staff-department"><SelectValue placeholder="Select department" /></SelectTrigger>
                      <SelectContent>{departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs font-medium">Role *</Label>
                    <Select value={formRole} onValueChange={setFormRole}>
                      <SelectTrigger data-testid="select-staff-role"><SelectValue placeholder="Select role" /></SelectTrigger>
                      <SelectContent>{roles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs font-medium">Base Salary (₹/month)</Label>
                    <Input type="number" placeholder="e.g., 25000" value={formSalary} onChange={(e) => setFormSalary(e.target.value)} data-testid="input-staff-salary" />
                  </div>
                  <div>
                    <Label className="text-xs font-medium">Joining Date</Label>
                    <Input type="date" value={formJoinDate} onChange={(e) => setFormJoinDate(e.target.value)} data-testid="input-staff-join-date" />
                  </div>
                </div>
                <div>
                  <Label className="text-xs font-medium">Permission Level</Label>
                  <Select value={formPermission} onValueChange={setFormPermission}>
                    <SelectTrigger data-testid="select-staff-permission"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Full Access">Full Access</SelectItem>
                      <SelectItem value="Management">Management</SelectItem>
                      <SelectItem value="HR Access">HR Access</SelectItem>
                      <SelectItem value="Tech Access">Tech Access</SelectItem>
                      <SelectItem value="Limited">Limited</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs font-medium">Login Password *</Label>
                  <Input type="password" placeholder="Set initial password" value={formPassword} onChange={(e) => setFormPassword(e.target.value)} data-testid="input-staff-password" />
                </div>
                <div>
                  <Label className="text-xs font-medium">Notes</Label>
                  <Textarea placeholder="Any additional notes about this staff member..." rows={2} value={formNotes} onChange={(e) => setFormNotes(e.target.value)} data-testid="input-staff-notes" />
                </div>
                <div className="flex gap-2 justify-end pt-2">
                  <Button variant="outline" onClick={() => { setAddOpen(false); resetForm(); }} data-testid="button-cancel-staff">Cancel</Button>
                  <Button onClick={handleAddStaff} data-testid="button-save-staff"><Save className="w-4 h-4 mr-1" /> Add Staff Member</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {staffStats.map((stat) => (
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
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input placeholder="Search by name, email, phone..." className="pl-8" value={searchText} onChange={(e) => setSearchText(e.target.value)} data-testid="input-search-staff" />
          </div>
          <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
            <SelectTrigger className="w-40" data-testid="select-department">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Departments">All Departments</SelectItem>
              {departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="w-36" data-testid="select-role-filter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Roles">All Roles</SelectItem>
              {roles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32" data-testid="select-status-filter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Status">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="On Leave">On Leave</SelectItem>
              <SelectItem value="Terminated">Terminated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <Card>
        <div className="p-4 border-b flex items-center justify-between gap-2 flex-wrap">
          <h3 className="font-semibold text-sm flex items-center gap-2"><Users className="w-4 h-4 text-primary" /> Staff Directory</h3>
          <Badge variant="secondary" className="text-xs">{filteredStaff.length} members</Badge>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Salary</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Permissions</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.map((staff) => (
                <TableRow key={staff.id} data-testid={`row-staff-${staff.id}`}>
                  <TableCell className="text-xs">{staff.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-semibold text-primary">{staff.name.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                      <span className="text-sm font-medium">{staff.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-xs space-y-0.5">
                      <div className="flex items-center gap-1"><Mail className="w-3 h-3" /> {staff.email}</div>
                      <div className="flex items-center gap-1 text-muted-foreground"><Phone className="w-3 h-3" /> {staff.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs"><MapPin className="w-3 h-3 inline mr-0.5" />{staff.city}</TableCell>
                  <TableCell className="text-xs font-medium">{staff.role}</TableCell>
                  <TableCell><Badge variant="outline" className="text-[10px]">{staff.department}</Badge></TableCell>
                  <TableCell>
                    <Badge variant={staff.status === "Active" ? "secondary" : "outline"} className="text-[10px]">
                      {staff.status === "Active" ? <CheckCircle className="w-3 h-3 mr-0.5 text-green-600" /> : <Clock className="w-3 h-3 mr-0.5 text-yellow-600" />}
                      {staff.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs font-medium">{staff.salary}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-500" />
                      <span className="text-xs font-medium">{staff.performance}%</span>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="outline" className="text-[10px]">{staff.permissions}</Badge></TableCell>
                  <TableCell className="text-xs text-muted-foreground"><Calendar className="w-3 h-3 inline mr-0.5" />{staff.joinDate}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" className="h-7 w-7" data-testid={`button-view-staff-${staff.id}`} onClick={() => toast({ title: "View staff", description: `Viewing ${staff.name}'s profile` })}><Eye className="w-3.5 h-3.5" /></Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7" data-testid={`button-edit-staff-${staff.id}`} onClick={() => toast({ title: "Edit staff", description: `Editing ${staff.name}'s profile` })}><Pencil className="w-3.5 h-3.5" /></Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" data-testid={`button-delete-staff-${staff.id}`} onClick={() => handleDelete(staff)}><Trash2 className="w-3.5 h-3.5" /></Button>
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
