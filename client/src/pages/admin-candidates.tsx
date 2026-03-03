import { useState, useMemo, useRef } from "react";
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
  Search,
  Download,
  Upload,
  Filter,
  Phone,
  Mail,
  MapPin,
  Briefcase,
  GraduationCap,
  Eye,
  MessageSquare,
  Star,
  Users,
  UserCheck,
  UserX,
  Clock,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const candidateStats = [
  { label: "Total Candidates", value: "12,450", icon: Users, color: "text-blue-600 dark:text-blue-400" },
  { label: "Active / Looking", value: "8,320", icon: UserCheck, color: "text-green-600 dark:text-green-400" },
  { label: "Placed This Month", value: "145", icon: Star, color: "text-orange-600 dark:text-orange-400" },
  { label: "Inactive / Old", value: "3,985", icon: UserX, color: "text-red-600 dark:text-red-400" },
];

const experienceLevels = ["All Experience", "Fresher", "0-1 Year", "1-3 Years", "3-5 Years", "5+ Years"];
const qualifications = ["All Qualification", "10th Pass", "12th Pass", "Graduate", "Post Graduate", "Diploma", "ITI"];
const cities = ["All Cities", "Mumbai", "Delhi NCR", "Bangalore", "Pune", "Hyderabad", "Chennai", "Jaipur", "Ahmedabad"];
const categories = ["All Categories", "Telecalling", "Sales", "HR", "IT", "Digital Marketing", "BPO", "Data Entry", "Accounts"];
const statuses = ["All Status", "Active", "Placed", "Not Available", "Blacklisted"];

const candidates = [
  { id: 1, name: "Rahul Sharma", phone: "9876543210", email: "rahul@gmail.com", city: "Mumbai", qualification: "Graduate", experience: "2 Years", category: "Telecalling", status: "Active", appliedJobs: 5, rating: 4.2, lastActive: "Today" },
  { id: 2, name: "Priya Patel", phone: "9876543211", email: "priya@gmail.com", city: "Delhi", qualification: "Post Graduate", experience: "3 Years", category: "HR", status: "Active", appliedJobs: 8, rating: 4.5, lastActive: "Today" },
  { id: 3, name: "Amit Kumar", phone: "9876543212", email: "amit@gmail.com", city: "Pune", qualification: "12th Pass", experience: "Fresher", category: "Sales", status: "Active", appliedJobs: 12, rating: 3.8, lastActive: "Yesterday" },
  { id: 4, name: "Neha Gupta", phone: "9876543213", email: "neha@gmail.com", city: "Bangalore", qualification: "Graduate", experience: "1 Year", category: "BPO", status: "Placed", appliedJobs: 3, rating: 4.0, lastActive: "3 days ago" },
  { id: 5, name: "Vikram Singh", phone: "9876543214", email: "vikram@gmail.com", city: "Hyderabad", qualification: "Diploma", experience: "4 Years", category: "IT", status: "Active", appliedJobs: 6, rating: 4.7, lastActive: "Today" },
  { id: 6, name: "Anita Reddy", phone: "9876543215", email: "anita@gmail.com", city: "Chennai", qualification: "Graduate", experience: "2 Years", category: "Digital Marketing", status: "Not Available", appliedJobs: 4, rating: 3.5, lastActive: "1 week ago" },
  { id: 7, name: "Suresh Yadav", phone: "9876543216", email: "suresh@gmail.com", city: "Jaipur", qualification: "10th Pass", experience: "Fresher", category: "Data Entry", status: "Active", appliedJobs: 15, rating: 3.2, lastActive: "Today" },
  { id: 8, name: "Meena Joshi", phone: "9876543217", email: "meena@gmail.com", city: "Ahmedabad", qualification: "Graduate", experience: "5 Years", category: "Accounts", status: "Active", appliedJobs: 2, rating: 4.8, lastActive: "Yesterday" },
  { id: 9, name: "Kiran Desai", phone: "9876543218", email: "kiran@gmail.com", city: "Mumbai", qualification: "Post Graduate", experience: "1 Year", category: "Telecalling", status: "Blacklisted", appliedJobs: 1, rating: 2.0, lastActive: "2 weeks ago" },
  { id: 10, name: "Pooja Mishra", phone: "9876543219", email: "pooja@gmail.com", city: "Delhi", qualification: "Graduate", experience: "3 Years", category: "Sales", status: "Active", appliedJobs: 7, rating: 4.3, lastActive: "Today" },
];

const statusColors: Record<string, string> = {
  "Active": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  "Placed": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  "Not Available": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  "Blacklisted": "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
};

function matchesExperience(candidateExp: string, filterExp: string): boolean {
  if (filterExp === "All Experience") return true;
  if (filterExp === "Fresher") return candidateExp === "Fresher";
  if (filterExp === "0-1 Year") return candidateExp === "Fresher" || candidateExp === "1 Year";
  if (filterExp === "1-3 Years") {
    const match = candidateExp.match(/(\d+)/);
    if (!match) return false;
    const years = parseInt(match[1]);
    return years >= 1 && years <= 3;
  }
  if (filterExp === "3-5 Years") {
    const match = candidateExp.match(/(\d+)/);
    if (!match) return false;
    const years = parseInt(match[1]);
    return years >= 3 && years <= 5;
  }
  if (filterExp === "5+ Years") {
    const match = candidateExp.match(/(\d+)/);
    if (!match) return false;
    return parseInt(match[1]) >= 5;
  }
  return true;
}

export default function AdminCandidates() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [searchText, setSearchText] = useState("");
  const [filterCity, setFilterCity] = useState("All Cities");
  const [filterCategory, setFilterCategory] = useState("All Categories");
  const [filterExperience, setFilterExperience] = useState("All Experience");
  const [filterQualification, setFilterQualification] = useState("All Qualification");
  const [filterStatus, setFilterStatus] = useState("All Status");

  const [appliedFilters, setAppliedFilters] = useState({
    city: "All Cities",
    category: "All Categories",
    experience: "All Experience",
    qualification: "All Qualification",
    status: "All Status",
  });

  const filteredCandidates = useMemo(() => {
    return candidates.filter((c) => {
      const text = searchText.toLowerCase();
      if (text && !c.name.toLowerCase().includes(text) && !c.phone.includes(text) && !c.email.toLowerCase().includes(text)) {
        return false;
      }
      if (appliedFilters.city !== "All Cities" && c.city !== appliedFilters.city) return false;
      if (appliedFilters.category !== "All Categories" && c.category !== appliedFilters.category) return false;
      if (!matchesExperience(c.experience, appliedFilters.experience)) return false;
      if (appliedFilters.qualification !== "All Qualification" && c.qualification !== appliedFilters.qualification) return false;
      if (appliedFilters.status !== "All Status" && c.status !== appliedFilters.status) return false;
      return true;
    });
  }, [searchText, appliedFilters]);

  function handleSearch() {
    const newFilters = {
      city: filterCity,
      category: filterCategory,
      experience: filterExperience,
      qualification: filterQualification,
      status: filterStatus,
    };
    setAppliedFilters(newFilters);
    const count = candidates.filter((c) => {
      const q = searchText.toLowerCase();
      if (q && !c.name.toLowerCase().includes(q) && !c.phone.includes(q) && !c.email.toLowerCase().includes(q)) return false;
      if (newFilters.city !== "All Cities" && c.city !== newFilters.city) return false;
      if (newFilters.category !== "All Categories" && c.category !== newFilters.category) return false;
      if (!matchesExperience(c.experience, newFilters.experience)) return false;
      if (newFilters.qualification !== "All Qualification" && c.qualification !== newFilters.qualification) return false;
      if (newFilters.status !== "All Status" && c.status !== newFilters.status) return false;
      return true;
    }).length;
    toast({ title: "Filters applied", description: `Found ${count} candidates` });
  }

  function handleReset() {
    setSearchText("");
    setFilterCity("All Cities");
    setFilterCategory("All Categories");
    setFilterExperience("All Experience");
    setFilterQualification("All Qualification");
    setFilterStatus("All Status");
    setAppliedFilters({
      city: "All Cities",
      category: "All Categories",
      experience: "All Experience",
      qualification: "All Qualification",
      status: "All Status",
    });
    toast({ title: "Filters reset", description: "Showing all candidates" });
  }

  function handleExport() {
    const headers = ["ID", "Name", "Phone", "Email", "City", "Qualification", "Experience", "Category", "Status", "Rating", "Applied Jobs", "Last Active"];
    const rows = filteredCandidates.map((c) => [c.id, c.name, c.phone, c.email, c.city, c.qualification, c.experience, c.category, c.status, c.rating, c.appliedJobs, c.lastActive]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "candidates.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Export complete", description: `Exported ${filteredCandidates.length} candidates to CSV` });
  }

  function handleImport() {
    fileInputRef.current?.click();
  }

  function handleFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      toast({ title: "File selected", description: `"${file.name}" ready for import` });
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleView(name: string) {
    toast({ title: "Viewing profile", description: `Viewing ${name}'s profile` });
  }

  function handleCall(phone: string) {
    window.open(`tel:${phone}`, "_self");
  }

  function handleWhatsApp(phone: string) {
    window.open(`https://wa.me/91${phone}`, "_blank");
  }

  return (
    <div className="p-4 sm:p-6 space-y-4 overflow-y-auto h-full">
      <input type="file" ref={fileInputRef} accept=".csv" className="hidden" onChange={handleFileSelected} data-testid="input-import-file" />

      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h1 className="text-xl font-bold" data-testid="text-candidates-title">Candidates Database</h1>
          <p className="text-sm text-muted-foreground">Search and manage all registered job seekers</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" data-testid="button-import-candidates" onClick={handleImport}>
            <Upload className="w-4 h-4 mr-1" /> Import CSV
          </Button>
          <Button variant="default" size="sm" data-testid="button-export-candidates" onClick={handleExport}>
            <Download className="w-4 h-4 mr-1" /> Export
          </Button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {candidateStats.map((stat) => (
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
          <Filter className="w-4 h-4 text-primary" /> Advanced Search & Filters
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          <div>
            <Label className="text-xs mb-1 block">Search</Label>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <Input placeholder="Name, phone, email..." value={searchText} onChange={(e) => setSearchText(e.target.value)} className="pl-8" data-testid="input-search-candidate" />
            </div>
          </div>
          <div>
            <Label className="text-xs mb-1 block">City</Label>
            <Select value={filterCity} onValueChange={setFilterCity}>
              <SelectTrigger data-testid="select-city"><SelectValue /></SelectTrigger>
              <SelectContent>{cities.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs mb-1 block">Category</Label>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger data-testid="select-category"><SelectValue /></SelectTrigger>
              <SelectContent>{categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs mb-1 block">Experience</Label>
            <Select value={filterExperience} onValueChange={setFilterExperience}>
              <SelectTrigger data-testid="select-experience"><SelectValue /></SelectTrigger>
              <SelectContent>{experienceLevels.map((e) => <SelectItem key={e} value={e}>{e}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          <div>
            <Label className="text-xs mb-1 block">Qualification</Label>
            <Select value={filterQualification} onValueChange={setFilterQualification}>
              <SelectTrigger data-testid="select-qualification"><SelectValue /></SelectTrigger>
              <SelectContent>{qualifications.map((q) => <SelectItem key={q} value={q}>{q}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs mb-1 block">Status</Label>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger data-testid="select-status"><SelectValue /></SelectTrigger>
              <SelectContent>{statuses.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="flex items-end gap-2 lg:col-span-2">
            <Button className="flex-1" data-testid="button-search-candidates" onClick={handleSearch}><Search className="w-4 h-4 mr-1" /> Search</Button>
            <Button variant="outline" data-testid="button-reset-filters" onClick={handleReset}>Reset</Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-4 border-b flex items-center justify-between gap-2 flex-wrap">
          <h3 className="font-semibold text-sm flex items-center gap-2"><Users className="w-4 h-4 text-primary" /> Candidate Records</h3>
          <Badge variant="secondary" className="text-xs">Showing {filteredCandidates.length} of {candidates.length}</Badge>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8">#</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Qualification</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Applied</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCandidates.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={12} className="text-center py-8 text-muted-foreground" data-testid="text-no-results">
                    No candidates match your filters
                  </TableCell>
                </TableRow>
              ) : (
                filteredCandidates.map((c) => (
                  <TableRow key={c.id} data-testid={`row-candidate-${c.id}`}>
                    <TableCell className="text-xs text-muted-foreground">{c.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-[10px] font-semibold text-primary">{c.name.split(' ').map(n => n[0]).join('')}</span>
                        </div>
                        <span className="text-sm font-medium">{c.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs space-y-0.5">
                        <div className="flex items-center gap-1"><Phone className="w-3 h-3" /> {c.phone}</div>
                        <div className="flex items-center gap-1 text-muted-foreground"><Mail className="w-3 h-3" /> {c.email}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs"><MapPin className="w-3 h-3 inline mr-0.5" />{c.city}</TableCell>
                    <TableCell className="text-xs"><GraduationCap className="w-3 h-3 inline mr-0.5" />{c.qualification}</TableCell>
                    <TableCell className="text-xs">{c.experience}</TableCell>
                    <TableCell><Badge variant="outline" className="text-[10px]">{c.category}</Badge></TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${statusColors[c.status] || ""}`}>{c.status}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500" />
                        <span className="text-xs font-medium">{c.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-center">{c.appliedJobs}</TableCell>
                    <TableCell className="text-xs text-muted-foreground"><Clock className="w-3 h-3 inline mr-0.5" />{c.lastActive}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button size="icon" variant="ghost" data-testid={`button-view-candidate-${c.id}`} onClick={() => handleView(c.name)}><Eye className="w-3.5 h-3.5" /></Button>
                        <Button size="icon" variant="ghost" data-testid={`button-call-candidate-${c.id}`} onClick={() => handleCall(c.phone)}><Phone className="w-3.5 h-3.5 text-green-600" /></Button>
                        <Button size="icon" variant="ghost" data-testid={`button-whatsapp-candidate-${c.id}`} onClick={() => handleWhatsApp(c.phone)}><MessageSquare className="w-3.5 h-3.5 text-emerald-600" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
