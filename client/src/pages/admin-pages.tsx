import { useState } from "react";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  FileText,
  Plus,
  Pencil,
  Eye,
  Trash2,
  BarChart3,
  BookOpen,
  Download,
  Activity,
  ScrollText,
  Mail,
  Settings,
  ClipboardList,
  FolderKanban,
  ListChecks,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

const initialPages = [
  { id: 1, title: "Home Page", slug: "/", status: "Published", views: 12450, lastModified: "22-02-2026" },
  { id: 2, title: "About Us", slug: "/about", status: "Published", views: 3200, lastModified: "20-02-2026" },
  { id: 3, title: "Contact", slug: "/contact", status: "Published", views: 2100, lastModified: "18-02-2026" },
  { id: 4, title: "Privacy Policy", slug: "/privacy", status: "Published", views: 890, lastModified: "15-02-2026" },
  { id: 5, title: "Terms & Conditions", slug: "/terms", status: "Draft", views: 0, lastModified: "10-02-2026" },
  { id: 6, title: "Careers Page", slug: "/careers", status: "Published", views: 5600, lastModified: "19-02-2026" },
];

const initialBlogPosts = [
  { id: 1, title: "Top 10 Telecalling Tips for Freshers", author: "Shabnam", status: "Published", views: 4500, date: "22-02-2026", category: "Tips" },
  { id: 2, title: "How to Crack Your First Interview", author: "Priyanshi", status: "Published", views: 3200, date: "20-02-2026", category: "Career" },
  { id: 3, title: "Why Companies Choose The Cretitude", author: "Admin", status: "Draft", views: 0, date: "18-02-2026", category: "Company" },
  { id: 4, title: "Digital Marketing Careers in 2026", author: "Amit", status: "Published", views: 2800, date: "15-02-2026", category: "Industry" },
  { id: 5, title: "Resume Writing Guide for Job Seekers", author: "Sneha", status: "Published", views: 6100, date: "12-02-2026", category: "Guide" },
];

const analyticsData = [
  { metric: "Page Views (Today)", value: "2,450", change: "+12%" },
  { metric: "Unique Visitors", value: "1,820", change: "+8%" },
  { metric: "Avg. Session Duration", value: "3m 42s", change: "+5%" },
  { metric: "Bounce Rate", value: "34%", change: "-3%" },
];

const initialActivityLogs = [
  { time: "14:32", user: "Shabnam", action: "Updated Home Page content", type: "edit" },
  { time: "13:15", user: "Admin", action: "Published blog: Telecalling Tips", type: "publish" },
  { time: "12:00", user: "Priyanshi", action: "Created new lead entry", type: "create" },
  { time: "11:45", user: "System", action: "Backup completed successfully", type: "system" },
  { time: "10:30", user: "Rajesh", action: "Exported CSV - 150 leads", type: "export" },
  { time: "09:15", user: "Admin", action: "Updated employer subscription", type: "edit" },
  { time: "08:00", user: "System", action: "Daily report email sent", type: "system" },
];

const adminLogs = [
  { time: "14:35", admin: "Super Admin", action: "Changed staff permissions for Rajesh", ip: "192.168.1.100", severity: "Warning" },
  { time: "13:20", admin: "Shabnam", action: "Approved employer: UrbanConnect", ip: "192.168.1.101", severity: "Info" },
  { time: "12:10", admin: "Super Admin", action: "Modified subscription plan pricing", ip: "192.168.1.100", severity: "Critical" },
  { time: "11:00", admin: "Priyanshi", action: "Bulk lead status update - 25 records", ip: "192.168.1.102", severity: "Info" },
  { time: "09:30", admin: "Super Admin", action: "Database backup initiated", ip: "192.168.1.100", severity: "Info" },
];

const initialEmailTemplates = [
  { id: 1, name: "Welcome Email", subject: "Welcome to The Cretitude!", type: "Transactional", status: "Active", sent: 4500 },
  { id: 2, name: "Job Alert", subject: "New jobs matching your profile", type: "Marketing", status: "Active", sent: 12000 },
  { id: 3, name: "Interview Schedule", subject: "Interview Confirmation", type: "Transactional", status: "Active", sent: 2100 },
  { id: 4, name: "Subscription Renewal", subject: "Your plan expires soon", type: "Marketing", status: "Paused", sent: 800 },
  { id: 5, name: "Password Reset", subject: "Reset your password", type: "Transactional", status: "Active", sent: 3200 },
];

const initialProjects = [
  { id: 1, name: "Mobile App Development", lead: "Rohit", status: "In Progress", progress: 65, deadline: "30-04-2026" },
  { id: 2, name: "WhatsApp API Integration", lead: "Amit", status: "In Progress", progress: 40, deadline: "15-03-2026" },
  { id: 3, name: "Meta Ads Campaign Q1", lead: "Shabnam", status: "Completed", progress: 100, deadline: "28-02-2026" },
  { id: 4, name: "AI Resume Parser", lead: "Rohit", status: "Planning", progress: 10, deadline: "30-06-2026" },
];

const caReportData = [
  { month: "Feb 2026", income: "₹4,82,500", expense: "₹1,23,800", gst: "₹86,850", tds: "₹48,250", netProfit: "₹2,23,600" },
  { month: "Jan 2026", income: "₹4,15,000", expense: "₹1,18,200", gst: "₹74,700", tds: "₹41,500", netProfit: "₹1,80,600" },
  { month: "Dec 2025", income: "₹3,90,000", expense: "₹1,05,000", gst: "₹70,200", tds: "₹39,000", netProfit: "₹1,75,800" },
];

const initialJobSheetData = [
  { id: 1, task: "Post 5 telecalling jobs", assignedTo: "Shabnam", client: "QuickHire India", dueDate: "23-02-2026", status: "In Progress" },
  { id: 2, task: "Screen 20 candidates for HR role", assignedTo: "Priyanshi", client: "TechStar Solutions", dueDate: "24-02-2026", status: "Pending" },
  { id: 3, task: "Generate leads from Meta campaign", assignedTo: "Rajesh", client: "Waasol Energy", dueDate: "22-02-2026", status: "Completed" },
  { id: 4, task: "Conduct follow-up calls", assignedTo: "Amit", client: "LeadMax Digital", dueDate: "23-02-2026", status: "In Progress" },
];

function downloadCSV(data: Record<string, unknown>[], filename: string) {
  if (data.length === 0) return;
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(","),
    ...data.map(row => headers.map(h => `"${String(row[h] ?? "").replace(/"/g, '""')}"`).join(","))
  ].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

export default function AdminPages() {
  const [location] = useLocation();
  const { toast } = useToast();

  const [pages, setPages] = useState(initialPages);
  const [blogPosts, setBlogPosts] = useState(initialBlogPosts);
  const [emailTemplates, setEmailTemplates] = useState(initialEmailTemplates);
  const [projects, setProjects] = useState(initialProjects);
  const [jobSheetData, setJobSheetData] = useState(initialJobSheetData);

  const [searchPages, setSearchPages] = useState("");
  const [searchBlog, setSearchBlog] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [activityFilter, setActivityFilter] = useState("");

  const [addPageOpen, setAddPageOpen] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState("");
  const [newPageSlug, setNewPageSlug] = useState("");
  const [newPageStatus, setNewPageStatus] = useState("Draft");

  const [addBlogOpen, setAddBlogOpen] = useState(false);
  const [newBlogTitle, setNewBlogTitle] = useState("");
  const [newBlogAuthor, setNewBlogAuthor] = useState("");
  const [newBlogCategory, setNewBlogCategory] = useState("");
  const [newBlogStatus, setNewBlogStatus] = useState("Draft");

  const [addTemplateOpen, setAddTemplateOpen] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState("");
  const [newTemplateSubject, setNewTemplateSubject] = useState("");
  const [newTemplateType, setNewTemplateType] = useState("Transactional");

  const [addProjectOpen, setAddProjectOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectLead, setNewProjectLead] = useState("");
  const [newProjectDeadline, setNewProjectDeadline] = useState("");

  const [addTaskOpen, setAddTaskOpen] = useState(false);
  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState("");
  const [newTaskClient, setNewTaskClient] = useState("");
  const [newTaskDueDate, setNewTaskDueDate] = useState("");

  const filteredPages = pages.filter(p =>
    p.title.toLowerCase().includes(searchPages.toLowerCase()) ||
    p.slug.toLowerCase().includes(searchPages.toLowerCase())
  );

  const filteredBlog = blogPosts.filter(p =>
    p.title.toLowerCase().includes(searchBlog.toLowerCase()) ||
    p.author.toLowerCase().includes(searchBlog.toLowerCase()) ||
    p.category.toLowerCase().includes(searchBlog.toLowerCase())
  );

  const filteredTemplates = emailTemplates.filter(t =>
    t.name.toLowerCase().includes(searchEmail.toLowerCase()) ||
    t.subject.toLowerCase().includes(searchEmail.toLowerCase())
  );

  const filteredActivityLogs = initialActivityLogs.filter(l =>
    l.action.toLowerCase().includes(activityFilter.toLowerCase()) ||
    l.user.toLowerCase().includes(activityFilter.toLowerCase()) ||
    l.type.toLowerCase().includes(activityFilter.toLowerCase())
  );

  const handleAddPage = () => {
    if (!newPageTitle.trim()) {
      toast({ title: "Validation Error", description: "Page title is required", variant: "destructive" });
      return;
    }
    const newPage = {
      id: pages.length + 1,
      title: newPageTitle,
      slug: newPageSlug || `/${newPageTitle.toLowerCase().replace(/\s+/g, "-")}`,
      status: newPageStatus,
      views: 0,
      lastModified: new Date().toLocaleDateString("en-GB").replace(/\//g, "-"),
    };
    setPages([...pages, newPage]);
    setAddPageOpen(false);
    setNewPageTitle("");
    setNewPageSlug("");
    setNewPageStatus("Draft");
    toast({ title: "Page Created", description: `"${newPage.title}" has been created successfully` });
  };

  const handleAddBlog = () => {
    if (!newBlogTitle.trim()) {
      toast({ title: "Validation Error", description: "Blog title is required", variant: "destructive" });
      return;
    }
    const newPost = {
      id: blogPosts.length + 1,
      title: newBlogTitle,
      author: newBlogAuthor || "Admin",
      status: newBlogStatus,
      views: 0,
      date: new Date().toLocaleDateString("en-GB").replace(/\//g, "-"),
      category: newBlogCategory || "General",
    };
    setBlogPosts([...blogPosts, newPost]);
    setAddBlogOpen(false);
    setNewBlogTitle("");
    setNewBlogAuthor("");
    setNewBlogCategory("");
    setNewBlogStatus("Draft");
    toast({ title: "Blog Post Created", description: `"${newPost.title}" has been created successfully` });
  };

  const handleAddTemplate = () => {
    if (!newTemplateName.trim()) {
      toast({ title: "Validation Error", description: "Template name is required", variant: "destructive" });
      return;
    }
    const newTmpl = {
      id: emailTemplates.length + 1,
      name: newTemplateName,
      subject: newTemplateSubject || "No subject",
      type: newTemplateType,
      status: "Active",
      sent: 0,
    };
    setEmailTemplates([...emailTemplates, newTmpl]);
    setAddTemplateOpen(false);
    setNewTemplateName("");
    setNewTemplateSubject("");
    setNewTemplateType("Transactional");
    toast({ title: "Template Created", description: `"${newTmpl.name}" has been created successfully` });
  };

  const handleAddProject = () => {
    if (!newProjectName.trim()) {
      toast({ title: "Validation Error", description: "Project name is required", variant: "destructive" });
      return;
    }
    const newProj = {
      id: projects.length + 1,
      name: newProjectName,
      lead: newProjectLead || "Unassigned",
      status: "Planning",
      progress: 0,
      deadline: newProjectDeadline || "TBD",
    };
    setProjects([...projects, newProj]);
    setAddProjectOpen(false);
    setNewProjectName("");
    setNewProjectLead("");
    setNewProjectDeadline("");
    toast({ title: "Project Created", description: `"${newProj.name}" has been created successfully` });
  };

  const handleAddTask = () => {
    if (!newTaskName.trim()) {
      toast({ title: "Validation Error", description: "Task name is required", variant: "destructive" });
      return;
    }
    const newTask = {
      id: jobSheetData.length + 1,
      task: newTaskName,
      assignedTo: newTaskAssignee || "Unassigned",
      client: newTaskClient || "N/A",
      dueDate: newTaskDueDate || "TBD",
      status: "Pending",
    };
    setJobSheetData([...jobSheetData, newTask]);
    setAddTaskOpen(false);
    setNewTaskName("");
    setNewTaskAssignee("");
    setNewTaskClient("");
    setNewTaskDueDate("");
    toast({ title: "Task Added", description: `"${newTask.task}" has been added successfully` });
  };

  const handleDeletePage = (id: number) => {
    const page = pages.find(p => p.id === id);
    setPages(pages.filter(p => p.id !== id));
    toast({ title: "Page Deleted", description: `"${page?.title}" has been deleted` });
  };

  const handleDeleteBlog = (id: number) => {
    const post = blogPosts.find(p => p.id === id);
    setBlogPosts(blogPosts.filter(p => p.id !== id));
    toast({ title: "Blog Post Deleted", description: `"${post?.title}" has been deleted` });
  };

  const getActiveTab = () => {
    if (location.includes("/admin/blog")) return "blog";
    if (location.includes("/admin/analytics")) return "analytics";
    if (location.includes("/admin/admin-logs")) return "admin-logs";
    if (location.includes("/admin/activity-logs")) return "activity-logs";
    if (location.includes("/admin/emails")) return "emails";
    if (location.includes("/admin/ca-report")) return "ca-report";
    if (location.includes("/admin/projects")) return "projects";
    if (location.includes("/admin/job-sheet")) return "job-sheet";
    if (location.includes("/admin/settings")) return "settings";
    return "pages";
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 overflow-y-auto h-full">
      <Tabs defaultValue={getActiveTab()} key={location}>
        <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
          <h1 className="text-xl font-bold" data-testid="text-pages-title">Content & System Management</h1>
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="pages"><FileText className="w-3 h-3 mr-1" />Pages</TabsTrigger>
            <TabsTrigger value="blog"><BookOpen className="w-3 h-3 mr-1" />Blog</TabsTrigger>
            <TabsTrigger value="analytics"><BarChart3 className="w-3 h-3 mr-1" />Analytics</TabsTrigger>
            <TabsTrigger value="admin-logs"><ScrollText className="w-3 h-3 mr-1" />Admin Logs</TabsTrigger>
            <TabsTrigger value="activity-logs"><Activity className="w-3 h-3 mr-1" />Activity</TabsTrigger>
            <TabsTrigger value="emails"><Mail className="w-3 h-3 mr-1" />Emails</TabsTrigger>
            <TabsTrigger value="ca-report"><ClipboardList className="w-3 h-3 mr-1" />CA Report</TabsTrigger>
            <TabsTrigger value="projects"><FolderKanban className="w-3 h-3 mr-1" />Projects</TabsTrigger>
            <TabsTrigger value="job-sheet"><ListChecks className="w-3 h-3 mr-1" />Job Sheet</TabsTrigger>
            <TabsTrigger value="settings"><Settings className="w-3 h-3 mr-1" />Settings</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="pages" className="space-y-4">
          <Card className="p-4 flex items-center justify-between gap-2">
            <Input
              placeholder="Search pages..."
              className="max-w-sm"
              data-testid="input-search-pages"
              value={searchPages}
              onChange={(e) => setSearchPages(e.target.value)}
            />
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                data-testid="button-export-pages"
                onClick={() => {
                  downloadCSV(filteredPages, "pages.csv");
                  toast({ title: "Export Complete", description: "Pages data exported as CSV" });
                }}
              >
                <Download className="w-4 h-4 mr-1" /> Export
              </Button>
              <Button data-testid="button-add-page" onClick={() => setAddPageOpen(true)}>
                <Plus className="w-4 h-4 mr-1" /> Add Page
              </Button>
            </div>
          </Card>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead>Last Modified</TableHead>
                  <TableHead className="w-24">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPages.map((page) => (
                  <TableRow key={page.id} data-testid={`row-page-${page.id}`}>
                    <TableCell className="text-xs">{page.id}</TableCell>
                    <TableCell className="font-medium text-sm">{page.title}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{page.slug}</TableCell>
                    <TableCell>
                      <Badge variant={page.status === "Published" ? "secondary" : "outline"} className="text-xs">
                        {page.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{page.views.toLocaleString()}</TableCell>
                    <TableCell className="text-xs">{page.lastModified}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          data-testid={`button-view-page-${page.id}`}
                          onClick={() => toast({ title: "View Page", description: `Viewing "${page.title}"` })}
                        >
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          data-testid={`button-edit-page-${page.id}`}
                          onClick={() => toast({ title: "Edit Page", description: `Editing "${page.title}"` })}
                        >
                          <Pencil className="w-3 h-3" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive"
                          data-testid={`button-delete-page-${page.id}`}
                          onClick={() => handleDeletePage(page.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="blog" className="space-y-4">
          <Card className="p-4 flex items-center justify-between gap-2">
            <Input
              placeholder="Search blog posts..."
              className="max-w-sm"
              data-testid="input-search-blog"
              value={searchBlog}
              onChange={(e) => setSearchBlog(e.target.value)}
            />
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                data-testid="button-export-blog"
                onClick={() => {
                  downloadCSV(filteredBlog, "blog-posts.csv");
                  toast({ title: "Export Complete", description: "Blog posts exported as CSV" });
                }}
              >
                <Download className="w-4 h-4 mr-1" /> Export
              </Button>
              <Button data-testid="button-add-blog-post" onClick={() => setAddBlogOpen(true)}>
                <Plus className="w-4 h-4 mr-1" /> New Post
              </Button>
            </div>
          </Card>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="w-24">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBlog.map((post) => (
                  <TableRow key={post.id} data-testid={`row-blog-${post.id}`}>
                    <TableCell className="text-xs">{post.id}</TableCell>
                    <TableCell className="font-medium text-sm">{post.title}</TableCell>
                    <TableCell className="text-xs">{post.author}</TableCell>
                    <TableCell><Badge variant="outline" className="text-[10px]">{post.category}</Badge></TableCell>
                    <TableCell>
                      <Badge variant={post.status === "Published" ? "secondary" : "outline"} className="text-xs">{post.status}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">{post.views.toLocaleString()}</TableCell>
                    <TableCell className="text-xs">{post.date}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          data-testid={`button-edit-blog-${post.id}`}
                          onClick={() => toast({ title: "Edit Post", description: `Editing "${post.title}"` })}
                        >
                          <Pencil className="w-3 h-3" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive"
                          data-testid={`button-delete-blog-${post.id}`}
                          onClick={() => handleDeleteBlog(post.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid sm:grid-cols-4 gap-3">
            {analyticsData.map((item) => (
              <Card key={item.metric} className="p-4 text-center" data-testid={`card-analytics-${item.metric.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
                <p className="text-2xl font-bold">{item.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.metric}</p>
                <Badge variant="secondary" className="text-xs mt-2 text-green-700 dark:text-green-300">{item.change}</Badge>
              </Card>
            ))}
          </div>
          <Card className="p-6 text-center">
            <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-semibold">Site Analytics Dashboard</h3>
            <p className="text-sm text-muted-foreground mt-1">Detailed traffic analytics, user behavior, and conversion tracking</p>
            <p className="text-xs text-muted-foreground mt-2">Integration with Google Analytics coming soon</p>
          </Card>
        </TabsContent>

        <TabsContent value="admin-logs" className="space-y-4">
          <Card>
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="font-semibold text-sm">Admin Action Logs</h3>
              <Button
                size="sm"
                variant="outline"
                className="text-xs"
                data-testid="button-export-admin-logs"
                onClick={() => {
                  downloadCSV(adminLogs, "admin-logs.csv");
                  toast({ title: "Export Complete", description: "Admin logs exported as CSV" });
                }}
              >
                <Download className="w-3 h-3 mr-1" /> Export
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Admin</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Severity</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {adminLogs.map((log, i) => (
                  <TableRow key={i} data-testid={`row-admin-log-${i}`}>
                    <TableCell className="text-xs">{log.time}</TableCell>
                    <TableCell className="text-sm font-medium">{log.admin}</TableCell>
                    <TableCell className="text-xs">{log.action}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{log.ip}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] ${log.severity === "Critical" ? "text-red-600 border-red-300" : log.severity === "Warning" ? "text-yellow-600 border-yellow-300" : ""}`}>
                        {log.severity}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="activity-logs" className="space-y-4">
          <Card>
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="font-semibold text-sm">Activity Logs</h3>
              <Input
                placeholder="Filter logs..."
                className="max-w-xs"
                data-testid="input-filter-activity-logs"
                value={activityFilter}
                onChange={(e) => setActivityFilter(e.target.value)}
              />
            </div>
            <div className="divide-y">
              {filteredActivityLogs.map((log, i) => (
                <div key={i} className="p-3 flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-12">{log.time}</span>
                  <div className={`w-2 h-2 rounded-full ${
                    log.type === "edit" ? "bg-blue-500" :
                    log.type === "publish" ? "bg-green-500" :
                    log.type === "create" ? "bg-purple-500" :
                    log.type === "export" ? "bg-orange-500" :
                    "bg-gray-400"
                  }`} />
                  <Badge variant="outline" className="text-[10px] w-20 justify-center">{log.user}</Badge>
                  <span className="text-xs">{log.action}</span>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="emails" className="space-y-4">
          <Card className="p-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-sm">Email Templates</h3>
              <Input
                placeholder="Search templates..."
                className="max-w-xs"
                data-testid="input-search-email"
                value={searchEmail}
                onChange={(e) => setSearchEmail(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                data-testid="button-export-email-templates"
                onClick={() => {
                  downloadCSV(filteredTemplates, "email-templates.csv");
                  toast({ title: "Export Complete", description: "Email templates exported as CSV" });
                }}
              >
                <Download className="w-4 h-4 mr-1" /> Export
              </Button>
              <Button size="sm" data-testid="button-add-email-template" onClick={() => setAddTemplateOpen(true)}>
                <Plus className="w-4 h-4 mr-1" /> New Template
              </Button>
            </div>
          </Card>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>Template Name</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Sent</TableHead>
                  <TableHead className="w-24">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTemplates.map((tmpl) => (
                  <TableRow key={tmpl.id} data-testid={`row-email-template-${tmpl.id}`}>
                    <TableCell className="text-xs">{tmpl.id}</TableCell>
                    <TableCell className="font-medium text-sm">{tmpl.name}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{tmpl.subject}</TableCell>
                    <TableCell><Badge variant="outline" className="text-[10px]">{tmpl.type}</Badge></TableCell>
                    <TableCell>
                      <Badge variant={tmpl.status === "Active" ? "secondary" : "outline"} className="text-xs">{tmpl.status}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">{tmpl.sent.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          data-testid={`button-edit-template-${tmpl.id}`}
                          onClick={() => toast({ title: "Edit Template", description: `Editing "${tmpl.name}"` })}
                        >
                          <Pencil className="w-3 h-3" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          data-testid={`button-view-template-${tmpl.id}`}
                          onClick={() => toast({ title: "View Template", description: `Viewing "${tmpl.name}" - Subject: ${tmpl.subject}` })}
                        >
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

        <TabsContent value="ca-report" className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-3">
            <Card className="p-4 text-center">
              <p className="text-2xl font-bold text-green-600">₹12,87,500</p>
              <p className="text-xs text-muted-foreground mt-1">Total Revenue (FY)</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-2xl font-bold text-red-600">₹3,47,000</p>
              <p className="text-xs text-muted-foreground mt-1">Total Expenses (FY)</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">₹9,40,500</p>
              <p className="text-xs text-muted-foreground mt-1">Net Profit (FY)</p>
            </Card>
          </div>
          <Card>
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="font-semibold text-sm">Monthly CA Report</h3>
              <Button
                size="sm"
                variant="outline"
                className="text-xs"
                data-testid="button-export-ca-report"
                onClick={() => {
                  downloadCSV(caReportData, "ca-report.csv");
                  toast({ title: "Export Complete", description: "CA report exported as CSV" });
                }}
              >
                <Download className="w-3 h-3 mr-1" /> Export Report
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Month</TableHead>
                  <TableHead>Income</TableHead>
                  <TableHead>Expense</TableHead>
                  <TableHead>GST</TableHead>
                  <TableHead>TDS</TableHead>
                  <TableHead>Net Profit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {caReportData.map((row) => (
                  <TableRow key={row.month}>
                    <TableCell className="font-medium text-sm">{row.month}</TableCell>
                    <TableCell className="text-sm text-green-600">{row.income}</TableCell>
                    <TableCell className="text-sm text-red-600">{row.expense}</TableCell>
                    <TableCell className="text-sm">{row.gst}</TableCell>
                    <TableCell className="text-sm">{row.tds}</TableCell>
                    <TableCell className="text-sm font-bold text-blue-600">{row.netProfit}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="projects" className="space-y-4">
          <Card className="p-4 flex items-center justify-between gap-2">
            <h3 className="font-semibold text-sm">Project Management</h3>
            <Button size="sm" data-testid="button-add-project" onClick={() => setAddProjectOpen(true)}>
              <Plus className="w-4 h-4 mr-1" /> New Project
            </Button>
          </Card>
          <div className="grid sm:grid-cols-2 gap-3">
            {projects.map((proj) => (
              <Card key={proj.id} className="p-4" data-testid={`card-project-${proj.id}`}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-sm">{proj.name}</h4>
                  <Badge variant={proj.status === "Completed" ? "secondary" : proj.status === "In Progress" ? "default" : "outline"} className="text-xs">
                    {proj.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">Lead: {proj.lead} | Deadline: {proj.deadline}</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${proj.progress}%` }} />
                  </div>
                  <span className="text-xs font-medium">{proj.progress}%</span>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="job-sheet" className="space-y-4">
          <Card className="p-4 flex items-center justify-between gap-2">
            <h3 className="font-semibold text-sm">Job Sheet / Task Tracker</h3>
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                data-testid="button-export-tasks"
                onClick={() => {
                  downloadCSV(jobSheetData, "job-sheet.csv");
                  toast({ title: "Export Complete", description: "Job sheet exported as CSV" });
                }}
              >
                <Download className="w-4 h-4 mr-1" /> Export
              </Button>
              <Button size="sm" data-testid="button-add-task" onClick={() => setAddTaskOpen(true)}>
                <Plus className="w-4 h-4 mr-1" /> Add Task
              </Button>
            </div>
          </Card>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>Task</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobSheetData.map((task) => (
                  <TableRow key={task.id} data-testid={`row-task-${task.id}`}>
                    <TableCell className="text-xs">{task.id}</TableCell>
                    <TableCell className="font-medium text-sm">{task.task}</TableCell>
                    <TableCell className="text-xs">{task.assignedTo}</TableCell>
                    <TableCell className="text-xs">{task.client}</TableCell>
                    <TableCell className="text-xs">{task.dueDate}</TableCell>
                    <TableCell>
                      <Badge variant={task.status === "Completed" ? "secondary" : task.status === "In Progress" ? "default" : "outline"} className="text-xs">
                        {task.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="p-4">
              <h3 className="font-semibold text-sm mb-3">General Settings</h3>
              <div className="space-y-3">
                <div><label className="text-xs font-medium block mb-1">Site Name</label><Input defaultValue="THE CRETITUDE" data-testid="input-site-name" /></div>
                <div><label className="text-xs font-medium block mb-1">Support Email</label><Input defaultValue="support@thecretitude.com" data-testid="input-support-email" /></div>
                <div><label className="text-xs font-medium block mb-1">Phone Number</label><Input defaultValue="+91 9876543000" data-testid="input-phone-number" /></div>
                <Button
                  size="sm"
                  data-testid="button-save-general-settings"
                  onClick={() => toast({ title: "Settings Saved", description: "General settings have been updated successfully" })}
                >
                  Save Changes
                </Button>
              </div>
            </Card>
            <Card className="p-4">
              <h3 className="font-semibold text-sm mb-3">Integration Keys</h3>
              <div className="space-y-3">
                <div><label className="text-xs font-medium block mb-1">Razorpay Key</label><Input type="password" defaultValue="rzp_live_xxxxx" data-testid="input-razorpay-key" /></div>
                <div><label className="text-xs font-medium block mb-1">WhatsApp API</label><Input type="password" defaultValue="whatsapp_xxxxx" data-testid="input-whatsapp-api" /></div>
                <div><label className="text-xs font-medium block mb-1">Meta API</label><Input type="password" defaultValue="meta_xxxxx" data-testid="input-meta-api" /></div>
                <Button
                  size="sm"
                  data-testid="button-update-keys"
                  onClick={() => toast({ title: "Keys Updated", description: "Integration keys have been updated successfully" })}
                >
                  Update Keys
                </Button>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={addPageOpen} onOpenChange={setAddPageOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Page</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label className="text-xs">Page Title</Label>
              <Input
                placeholder="Enter page title"
                value={newPageTitle}
                onChange={(e) => setNewPageTitle(e.target.value)}
                data-testid="input-new-page-title"
              />
            </div>
            <div>
              <Label className="text-xs">Slug</Label>
              <Input
                placeholder="/page-slug"
                value={newPageSlug}
                onChange={(e) => setNewPageSlug(e.target.value)}
                data-testid="input-new-page-slug"
              />
            </div>
            <div>
              <Label className="text-xs">Status</Label>
              <Select value={newPageStatus} onValueChange={setNewPageStatus}>
                <SelectTrigger data-testid="select-new-page-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Published">Published</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddPageOpen(false)} data-testid="button-cancel-add-page">Cancel</Button>
            <Button onClick={handleAddPage} data-testid="button-submit-add-page">Create Page</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={addBlogOpen} onOpenChange={setAddBlogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Blog Post</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label className="text-xs">Post Title</Label>
              <Input
                placeholder="Enter blog title"
                value={newBlogTitle}
                onChange={(e) => setNewBlogTitle(e.target.value)}
                data-testid="input-new-blog-title"
              />
            </div>
            <div>
              <Label className="text-xs">Author</Label>
              <Input
                placeholder="Author name"
                value={newBlogAuthor}
                onChange={(e) => setNewBlogAuthor(e.target.value)}
                data-testid="input-new-blog-author"
              />
            </div>
            <div>
              <Label className="text-xs">Category</Label>
              <Input
                placeholder="e.g. Tips, Career, Industry"
                value={newBlogCategory}
                onChange={(e) => setNewBlogCategory(e.target.value)}
                data-testid="input-new-blog-category"
              />
            </div>
            <div>
              <Label className="text-xs">Status</Label>
              <Select value={newBlogStatus} onValueChange={setNewBlogStatus}>
                <SelectTrigger data-testid="select-new-blog-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Published">Published</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddBlogOpen(false)} data-testid="button-cancel-add-blog">Cancel</Button>
            <Button onClick={handleAddBlog} data-testid="button-submit-add-blog">Create Post</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={addTemplateOpen} onOpenChange={setAddTemplateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Email Template</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label className="text-xs">Template Name</Label>
              <Input
                placeholder="Enter template name"
                value={newTemplateName}
                onChange={(e) => setNewTemplateName(e.target.value)}
                data-testid="input-new-template-name"
              />
            </div>
            <div>
              <Label className="text-xs">Subject Line</Label>
              <Input
                placeholder="Email subject"
                value={newTemplateSubject}
                onChange={(e) => setNewTemplateSubject(e.target.value)}
                data-testid="input-new-template-subject"
              />
            </div>
            <div>
              <Label className="text-xs">Type</Label>
              <Select value={newTemplateType} onValueChange={setNewTemplateType}>
                <SelectTrigger data-testid="select-new-template-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Transactional">Transactional</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddTemplateOpen(false)} data-testid="button-cancel-add-template">Cancel</Button>
            <Button onClick={handleAddTemplate} data-testid="button-submit-add-template">Create Template</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={addProjectOpen} onOpenChange={setAddProjectOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Project</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label className="text-xs">Project Name</Label>
              <Input
                placeholder="Enter project name"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                data-testid="input-new-project-name"
              />
            </div>
            <div>
              <Label className="text-xs">Project Lead</Label>
              <Input
                placeholder="Lead name"
                value={newProjectLead}
                onChange={(e) => setNewProjectLead(e.target.value)}
                data-testid="input-new-project-lead"
              />
            </div>
            <div>
              <Label className="text-xs">Deadline</Label>
              <Input
                placeholder="DD-MM-YYYY"
                value={newProjectDeadline}
                onChange={(e) => setNewProjectDeadline(e.target.value)}
                data-testid="input-new-project-deadline"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddProjectOpen(false)} data-testid="button-cancel-add-project">Cancel</Button>
            <Button onClick={handleAddProject} data-testid="button-submit-add-project">Create Project</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={addTaskOpen} onOpenChange={setAddTaskOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Task</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label className="text-xs">Task Description</Label>
              <Input
                placeholder="Enter task description"
                value={newTaskName}
                onChange={(e) => setNewTaskName(e.target.value)}
                data-testid="input-new-task-name"
              />
            </div>
            <div>
              <Label className="text-xs">Assigned To</Label>
              <Input
                placeholder="Staff member name"
                value={newTaskAssignee}
                onChange={(e) => setNewTaskAssignee(e.target.value)}
                data-testid="input-new-task-assignee"
              />
            </div>
            <div>
              <Label className="text-xs">Client</Label>
              <Input
                placeholder="Client name"
                value={newTaskClient}
                onChange={(e) => setNewTaskClient(e.target.value)}
                data-testid="input-new-task-client"
              />
            </div>
            <div>
              <Label className="text-xs">Due Date</Label>
              <Input
                placeholder="DD-MM-YYYY"
                value={newTaskDueDate}
                onChange={(e) => setNewTaskDueDate(e.target.value)}
                data-testid="input-new-task-due-date"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddTaskOpen(false)} data-testid="button-cancel-add-task">Cancel</Button>
            <Button onClick={handleAddTask} data-testid="button-submit-add-task">Add Task</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
