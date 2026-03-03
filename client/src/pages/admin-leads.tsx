import { useState, useRef, useMemo } from "react";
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
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Search,
  Calendar,
  Phone,
  Download,
  RotateCcw,
  FileText,
  Upload,
  Plus,
  Filter,
  PhoneCall,
  RefreshCw,
  MessageSquare,
  Users,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const leadStats = [
  { label: "Missed", value: 12, color: "bg-red-500", textColor: "text-red-600 dark:text-red-400" },
  { label: "Today's", value: 28, color: "bg-blue-500", textColor: "text-blue-600 dark:text-blue-400" },
  { label: "Upcoming", value: 15, color: "bg-green-500", textColor: "text-green-600 dark:text-green-400" },
  { label: "Total", value: 1250, color: "bg-gray-500", textColor: "text-foreground" },
];

const admins = ["All Admins", "Shabnam", "Priyanshi", "Rajesh", "Amit"];
const statuses = ["All Status", "New", "Contacted", "Interested", "Not Interested", "Follow Up", "Converted", "Closed"];
const sources = ["Meta Ads", "Google Ads", "WhatsApp", "Website", "Referral", "Other"];

interface Lead {
  id: number;
  name: string;
  phone: string;
  email: string;
  source: string;
  status: string;
  assignedTo: string;
  date: string;
  city: string;
}

const initialLeads: Lead[] = [
  { id: 1, name: "Rahul Sharma", phone: "9876543210", email: "rahul@gmail.com", source: "Meta Ads", status: "New", assignedTo: "Shabnam", date: "22-02-2026", city: "Mumbai" },
  { id: 2, name: "Priya Patel", phone: "9876543211", email: "priya@gmail.com", source: "Google Ads", status: "Contacted", assignedTo: "Priyanshi", date: "22-02-2026", city: "Delhi" },
  { id: 3, name: "Amit Kumar", phone: "9876543212", email: "amit@gmail.com", source: "WhatsApp", status: "Interested", assignedTo: "Shabnam", date: "21-02-2026", city: "Pune" },
  { id: 4, name: "Neha Gupta", phone: "9876543213", email: "neha@gmail.com", source: "Website", status: "Follow Up", assignedTo: "Rajesh", date: "21-02-2026", city: "Bangalore" },
  { id: 5, name: "Vikram Singh", phone: "9876543214", email: "vikram@gmail.com", source: "Meta Ads", status: "New", assignedTo: "Amit", date: "20-02-2026", city: "Hyderabad" },
  { id: 6, name: "Anita Reddy", phone: "9876543215", email: "anita@gmail.com", source: "Google Ads", status: "Converted", assignedTo: "Priyanshi", date: "20-02-2026", city: "Chennai" },
  { id: 7, name: "Suresh Yadav", phone: "9876543216", email: "suresh@gmail.com", source: "Referral", status: "Not Interested", assignedTo: "Shabnam", date: "19-02-2026", city: "Jaipur" },
  { id: 8, name: "Meena Joshi", phone: "9876543217", email: "meena@gmail.com", source: "Meta Ads", status: "Contacted", assignedTo: "Rajesh", date: "19-02-2026", city: "Ahmedabad" },
];

const statusColors: Record<string, string> = {
  "New": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  "Contacted": "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  "Interested": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  "Not Interested": "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  "Follow Up": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  "Converted": "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
  "Closed": "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300",
};

const quickFilters = [
  { label: "Today" },
  { label: "Yesterday" },
  { label: "7 Days" },
  { label: "30 Days" },
  { label: "This Month" },
  { label: "All" },
];

function parseDateDDMMYYYY(dateStr: string): Date {
  const [dd, mm, yyyy] = dateStr.split("-").map(Number);
  return new Date(yyyy, mm - 1, dd);
}

function formatDateDDMMYYYY(date: Date): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export default function AdminLeads() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [leadsData, setLeadsData] = useState<Lead[]>(initialLeads);
  const [searchText, setSearchText] = useState("");
  const [adminFilter, setAdminFilter] = useState("All Admins");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [activeQuickFilter, setActiveQuickFilter] = useState("");
  const [appliedFilters, setAppliedFilters] = useState(false);

  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [newLead, setNewLead] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    source: "Meta Ads",
    status: "New",
    assignedTo: "Shabnam",
  });

  const getQuickFilterDateRange = (label: string): { from: Date; to: Date } | null => {
    const today = new Date(2026, 1, 22);
    today.setHours(0, 0, 0, 0);
    const to = new Date(today);

    switch (label) {
      case "Today":
        return { from: today, to };
      case "Yesterday": {
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        return { from: yesterday, to: yesterday };
      }
      case "7 Days": {
        const from = new Date(today);
        from.setDate(from.getDate() - 6);
        return { from, to };
      }
      case "30 Days": {
        const from = new Date(today);
        from.setDate(from.getDate() - 29);
        return { from, to };
      }
      case "This Month": {
        const from = new Date(today.getFullYear(), today.getMonth(), 1);
        return { from, to };
      }
      case "All":
        return null;
      default:
        return null;
    }
  };

  const filteredLeads = useMemo(() => {
    let result = leadsData;

    if (searchText.trim()) {
      const q = searchText.toLowerCase();
      result = result.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.phone.includes(q) ||
          l.email.toLowerCase().includes(q) ||
          l.city.toLowerCase().includes(q)
      );
    }

    if (appliedFilters || activeQuickFilter) {
      if (adminFilter !== "All Admins") {
        result = result.filter((l) => l.assignedTo === adminFilter);
      }
      if (statusFilter !== "All Status") {
        result = result.filter((l) => l.status === statusFilter);
      }

      if (activeQuickFilter) {
        const range = getQuickFilterDateRange(activeQuickFilter);
        if (range) {
          result = result.filter((l) => {
            const d = parseDateDDMMYYYY(l.date);
            return d >= range.from && d <= range.to;
          });
        }
      } else if (dateFrom || dateTo) {
        result = result.filter((l) => {
          const d = parseDateDDMMYYYY(l.date);
          if (dateFrom) {
            const from = new Date(dateFrom);
            if (d < from) return false;
          }
          if (dateTo) {
            const to = new Date(dateTo);
            if (d > to) return false;
          }
          return true;
        });
      }
    }

    return result;
  }, [leadsData, searchText, adminFilter, statusFilter, dateFrom, dateTo, activeQuickFilter, appliedFilters]);

  const handleQuickFilter = (label: string) => {
    setActiveQuickFilter(label);
    setDateFrom("");
    setDateTo("");
    setAppliedFilters(true);
  };

  const handleSearchFilter = () => {
    setActiveQuickFilter("");
    setAppliedFilters(true);
    toast({ title: "Filters applied", description: "Leads have been filtered based on your criteria." });
  };

  const handleResetAll = () => {
    setSearchText("");
    setAdminFilter("All Admins");
    setStatusFilter("All Status");
    setDateFrom("");
    setDateTo("");
    setActiveQuickFilter("");
    setAppliedFilters(false);
    toast({ title: "Filters reset", description: "All filters have been cleared." });
  };

  const handleExportCSV = () => {
    const headers = ["ID", "Name", "Phone", "Email", "City", "Source", "Status", "Assigned To", "Date"];
    const rows = filteredLeads.map((l) => [l.id, l.name, l.phone, l.email, l.city, l.source, l.status, l.assignedTo, l.date]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "leads_export.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Export complete", description: `Exported ${filteredLeads.length} leads as CSV.` });
  };

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      toast({ title: "File selected", description: `"${file.name}" selected for import.` });
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAddLead = () => {
    if (!newLead.name.trim() || !newLead.phone.trim()) {
      toast({ title: "Validation error", description: "Name and phone are required.", variant: "destructive" });
      return;
    }
    const nextId = Math.max(...leadsData.map((l) => l.id), 0) + 1;
    const lead: Lead = {
      id: nextId,
      name: newLead.name,
      phone: newLead.phone,
      email: newLead.email,
      city: newLead.city,
      source: newLead.source,
      status: newLead.status,
      assignedTo: newLead.assignedTo,
      date: formatDateDDMMYYYY(new Date()),
    };
    setLeadsData((prev) => [lead, ...prev]);
    setNewLead({ name: "", phone: "", email: "", city: "", source: "Meta Ads", status: "New", assignedTo: "Shabnam" });
    setAddDialogOpen(false);
    toast({ title: "Lead added", description: `${lead.name} has been added successfully.` });
  };

  const handleCall = (lead: Lead) => {
    window.open(`tel:${lead.phone}`, "_self");
  };

  const handleWhatsApp = (lead: Lead) => {
    window.open(`https://wa.me/91${lead.phone}`, "_blank");
  };

  const handleView = (lead: Lead) => {
    toast({ title: "Viewing lead", description: `Viewing ${lead.name}'s details.` });
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 overflow-y-auto h-full">
      <input type="file" ref={fileInputRef} accept=".csv" className="hidden" onChange={handleFileSelected} data-testid="input-import-file" />

      <Card className="p-4">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2" data-testid="text-leads-title">
            <Filter className="w-5 h-5 text-primary" /> Search & Filters
          </h2>
          <div className="flex gap-1 flex-wrap">
            {quickFilters.map((f) => (
              <Button
                key={f.label}
                size="sm"
                variant={activeQuickFilter === f.label ? "default" : "secondary"}
                className="text-xs"
                data-testid={`button-filter-${f.label.toLowerCase().replace(' ', '-')}`}
                onClick={() => handleQuickFilter(f.label)}
              >
                {f.label}
              </Button>
            ))}
            <Button size="sm" variant="outline" className="text-xs" data-testid="button-reset-filter" onClick={handleResetAll}>Reset</Button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <Label className="text-xs font-medium flex items-center gap-1 mb-1.5">
              <Search className="w-3 h-3" /> Advanced Search
            </Label>
            <Input
              placeholder="Search by name, phone, email, message..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              data-testid="input-lead-search"
            />
          </div>
          <div>
            <Label className="text-xs font-medium flex items-center gap-1 mb-1.5">
              <Calendar className="w-3 h-3" /> Date Range
            </Label>
            <div className="flex gap-2">
              <Input type="date" className="flex-1" data-testid="input-date-from" value={dateFrom} onChange={(e) => { setDateFrom(e.target.value); setActiveQuickFilter(""); }} />
              <span className="flex items-center text-xs text-muted-foreground">to</span>
              <Input type="date" className="flex-1" data-testid="input-date-to" value={dateTo} onChange={(e) => { setDateTo(e.target.value); setActiveQuickFilter(""); }} />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <Label className="text-xs font-medium flex items-center gap-1 mb-1.5">
              <Users className="w-3 h-3" /> Assign To Admin
            </Label>
            <Select value={adminFilter} onValueChange={setAdminFilter}>
              <SelectTrigger data-testid="select-assign-admin">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {admins.map((a) => (
                  <SelectItem key={a} value={a}>{a}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs font-medium flex items-center gap-1 mb-1.5">
              <FileText className="w-3 h-3" /> Lead Status
            </Label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger data-testid="select-lead-status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Button variant="default" className="text-xs" data-testid="button-search-filter" onClick={handleSearchFilter}>
            <Search className="w-3 h-3 mr-1" /> Search & Filter
          </Button>
          <Button variant="outline" className="text-xs" data-testid="button-call-logs" onClick={() => toast({ title: "Call Logs", description: "Call logs feature coming soon." })}>
            <PhoneCall className="w-3 h-3 mr-1" /> Call Logs
          </Button>
          <Button variant="destructive" className="text-xs" data-testid="button-bulk-change" onClick={() => toast({ title: "Bulk Change", description: "Select leads first to perform bulk changes." })}>
            <RefreshCw className="w-3 h-3 mr-1" /> Bulk Change
          </Button>
          <Button variant="default" className="text-xs" data-testid="button-export-csv" onClick={handleExportCSV}>
            <Download className="w-3 h-3 mr-1" /> Export CSV
          </Button>
          <Button variant="outline" className="text-xs" data-testid="button-reset-all" onClick={handleResetAll}>
            <RotateCcw className="w-3 h-3 mr-1" /> Reset All
          </Button>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2" data-testid="text-leads-overview">
            <FileText className="w-5 h-5" /> Leads Overview
          </h2>
          <div className="flex items-center gap-2 flex-wrap">
            {leadStats.map((s) => (
              <Badge key={s.label} variant="outline" className="text-xs px-2 py-1">
                <span className={`w-2 h-2 rounded-full ${s.color} mr-1 inline-block`} />
                {s.label}: <span className={`font-bold ml-0.5 ${s.textColor}`}>{s.value}</span>
              </Badge>
            ))}
            <Button size="sm" variant="default" className="text-xs" data-testid="button-add-new-lead" onClick={() => setAddDialogOpen(true)}>
              <Plus className="w-3 h-3 mr-1" /> Add New
            </Button>
            <Button size="sm" variant="outline" className="text-xs" data-testid="button-import-leads" onClick={handleImport}>
              <Upload className="w-3 h-3 mr-1" /> Import
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-4 border-b">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Users className="w-4 h-4 text-green-600" /> Active Leads ({filteredLeads.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8">#</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="w-28">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center text-muted-foreground py-8" data-testid="text-no-leads">
                    No leads found matching your filters.
                  </TableCell>
                </TableRow>
              ) : (
                filteredLeads.map((lead) => (
                  <TableRow key={lead.id} data-testid={`row-lead-${lead.id}`}>
                    <TableCell className="text-xs text-muted-foreground">{lead.id}</TableCell>
                    <TableCell className="text-sm font-medium">{lead.name}</TableCell>
                    <TableCell className="text-sm">{lead.phone}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{lead.email}</TableCell>
                    <TableCell className="text-xs">{lead.city}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px]">{lead.source}</Badge>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${statusColors[lead.status] || ""}`}>
                        {lead.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs">{lead.assignedTo}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{lead.date}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button size="icon" variant="ghost" title="Call" data-testid={`button-call-lead-${lead.id}`} onClick={() => handleCall(lead)}>
                          <Phone className="w-3 h-3 text-green-600" />
                        </Button>
                        <Button size="icon" variant="ghost" title="WhatsApp" data-testid={`button-whatsapp-lead-${lead.id}`} onClick={() => handleWhatsApp(lead)}>
                          <MessageSquare className="w-3 h-3 text-emerald-600" />
                        </Button>
                        <Button size="icon" variant="ghost" title="View" data-testid={`button-view-lead-${lead.id}`} onClick={() => handleView(lead)}>
                          <FileText className="w-3 h-3 text-blue-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle data-testid="text-add-lead-title">Add New Lead</DialogTitle>
            <DialogDescription>Fill in the details to create a new lead.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label className="text-xs mb-1 block">Name *</Label>
              <Input placeholder="Full name" value={newLead.name} onChange={(e) => setNewLead((p) => ({ ...p, name: e.target.value }))} data-testid="input-new-lead-name" />
            </div>
            <div>
              <Label className="text-xs mb-1 block">Phone *</Label>
              <Input placeholder="Phone number" value={newLead.phone} onChange={(e) => setNewLead((p) => ({ ...p, phone: e.target.value }))} data-testid="input-new-lead-phone" />
            </div>
            <div>
              <Label className="text-xs mb-1 block">Email</Label>
              <Input placeholder="Email address" value={newLead.email} onChange={(e) => setNewLead((p) => ({ ...p, email: e.target.value }))} data-testid="input-new-lead-email" />
            </div>
            <div>
              <Label className="text-xs mb-1 block">City</Label>
              <Input placeholder="City" value={newLead.city} onChange={(e) => setNewLead((p) => ({ ...p, city: e.target.value }))} data-testid="input-new-lead-city" />
            </div>
            <div>
              <Label className="text-xs mb-1 block">Source</Label>
              <Select value={newLead.source} onValueChange={(v) => setNewLead((p) => ({ ...p, source: v }))}>
                <SelectTrigger data-testid="select-new-lead-source">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sources.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1 block">Status</Label>
              <Select value={newLead.status} onValueChange={(v) => setNewLead((p) => ({ ...p, status: v }))}>
                <SelectTrigger data-testid="select-new-lead-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statuses.filter((s) => s !== "All Status").map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1 block">Assigned To</Label>
              <Select value={newLead.assignedTo} onValueChange={(v) => setNewLead((p) => ({ ...p, assignedTo: v }))}>
                <SelectTrigger data-testid="select-new-lead-assigned">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {admins.filter((a) => a !== "All Admins").map((a) => (
                    <SelectItem key={a} value={a}>{a}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddDialogOpen(false)} data-testid="button-cancel-add-lead">Cancel</Button>
            <Button onClick={handleAddLead} data-testid="button-submit-add-lead">Add Lead</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
