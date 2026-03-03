import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  FileText,
  Plus,
  Pencil,
  Eye,
  Trash2,
  Globe,
  Search,
  BarChart3,
  Layout,
  Code,
  ExternalLink,
  Copy,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const initialPages = [
  { id: 1, title: "Home Page", slug: "/", template: "Landing", status: "Published", views: 12450, seoTitle: "THE CRETITUDE - AI Powered Job Portal", lastModified: "22-02-2026", author: "Admin" },
  { id: 2, title: "About Us", slug: "/about", template: "Content", status: "Published", views: 3200, seoTitle: "About Us - THE CRETITUDE", lastModified: "20-02-2026", author: "Shabnam" },
  { id: 3, title: "Contact Us", slug: "/contact", template: "Contact", status: "Published", views: 2100, seoTitle: "Contact Us - THE CRETITUDE", lastModified: "18-02-2026", author: "Admin" },
  { id: 4, title: "Privacy Policy", slug: "/privacy", template: "Legal", status: "Published", views: 890, seoTitle: "Privacy Policy - THE CRETITUDE", lastModified: "15-02-2026", author: "Admin" },
  { id: 5, title: "Terms & Conditions", slug: "/terms", template: "Legal", status: "Draft", views: 0, seoTitle: "Terms & Conditions", lastModified: "10-02-2026", author: "Admin" },
  { id: 6, title: "Careers at Cretitude", slug: "/careers", template: "Careers", status: "Published", views: 5600, seoTitle: "Careers - Join THE CRETITUDE Team", lastModified: "19-02-2026", author: "Priyanshi" },
  { id: 7, title: "Pricing Plans", slug: "/pricing", template: "Pricing", status: "Published", views: 4200, seoTitle: "Pricing Plans - THE CRETITUDE", lastModified: "17-02-2026", author: "Admin" },
  { id: 8, title: "FAQ", slug: "/faq", template: "Content", status: "Published", views: 1800, seoTitle: "Frequently Asked Questions", lastModified: "14-02-2026", author: "Shabnam" },
  { id: 9, title: "For Employers", slug: "/for-employers", template: "Landing", status: "Published", views: 3400, seoTitle: "Hire Faster - THE CRETITUDE for Employers", lastModified: "16-02-2026", author: "Admin" },
  { id: 10, title: "Testimonials", slug: "/testimonials", template: "Content", status: "Draft", views: 0, seoTitle: "Client Testimonials", lastModified: "12-02-2026", author: "Priyanshi" },
];

const templates = ["Landing", "Content", "Contact", "Legal", "Careers", "Pricing", "Custom"];

export default function AdminManagePages() {
  const { toast } = useToast();
  const [searchText, setSearchText] = useState("");
  const [templateFilter, setTemplateFilter] = useState("All Templates");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [pages, setPages] = useState(initialPages);
  const [createOpen, setCreateOpen] = useState(false);

  const [formTitle, setFormTitle] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formTemplate, setFormTemplate] = useState("Content");
  const [formSeoTitle, setFormSeoTitle] = useState("");
  const [formMetaDesc, setFormMetaDesc] = useState("");
  const [formContent, setFormContent] = useState("");

  const filteredPages = pages.filter((page) => {
    const matchesSearch = searchText === "" ||
      page.title.toLowerCase().includes(searchText.toLowerCase()) ||
      page.slug.toLowerCase().includes(searchText.toLowerCase());
    const matchesTemplate = templateFilter === "All Templates" || page.template === templateFilter;
    const matchesStatus = statusFilter === "All Status" || page.status === statusFilter;
    return matchesSearch && matchesTemplate && matchesStatus;
  });

  const pageStats = [
    { label: "Total Pages", value: pages.length.toString(), color: "text-blue-600 dark:text-blue-400" },
    { label: "Published", value: pages.filter(p => p.status === "Published").length.toString(), color: "text-green-600 dark:text-green-400" },
    { label: "Draft", value: pages.filter(p => p.status === "Draft").length.toString(), color: "text-yellow-600 dark:text-yellow-400" },
    { label: "Total Views", value: pages.reduce((sum, p) => sum + p.views, 0).toLocaleString(), color: "text-purple-600 dark:text-purple-400" },
  ];

  const resetForm = () => {
    setFormTitle("");
    setFormSlug("");
    setFormTemplate("Content");
    setFormSeoTitle("");
    setFormMetaDesc("");
    setFormContent("");
  };

  const handleCreatePage = (status: string) => {
    if (!formTitle) {
      toast({ title: "Validation error", description: "Please enter a page title", variant: "destructive" });
      return;
    }
    const newId = Math.max(...pages.map(p => p.id), 0) + 1;
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}-${String(today.getMonth() + 1).padStart(2, '0')}-${today.getFullYear()}`;
    const newPage = {
      id: newId,
      title: formTitle,
      slug: formSlug || `/${formTitle.toLowerCase().replace(/\s+/g, '-')}`,
      template: formTemplate,
      status,
      views: 0,
      seoTitle: formSeoTitle || formTitle,
      lastModified: dateStr,
      author: "Admin",
    };
    setPages([...pages, newPage]);
    resetForm();
    setCreateOpen(false);
    toast({ title: "Page created", description: `"${formTitle}" has been ${status === "Published" ? "published" : "saved as draft"}` });
  };

  const handleCopySlug = (slug: string) => {
    navigator.clipboard.writeText(window.location.origin + slug);
    toast({ title: "Copied to clipboard", description: `URL slug "${slug}" copied` });
  };

  const handlePreview = (page: typeof pages[0]) => {
    const previewUrl = window.location.origin + page.slug;
    window.open(previewUrl, "_blank");
    toast({ title: "Preview opened", description: `Opening preview for "${page.title}"` });
  };

  const handleEdit = (page: typeof pages[0]) => {
    toast({ title: "Edit page", description: `Editing "${page.title}"` });
  };

  const handleDelete = (page: typeof pages[0]) => {
    setPages(pages.filter(p => p.id !== page.id));
    toast({ title: "Page deleted", description: `"${page.title}" has been removed` });
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 overflow-y-auto h-full">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h1 className="text-xl font-bold" data-testid="text-manage-pages-title">Manage Pages</h1>
          <p className="text-sm text-muted-foreground">Create, edit, and manage website pages with SEO settings</p>
        </div>
        <Dialog open={createOpen} onOpenChange={(open) => { setCreateOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button data-testid="button-create-page"><Plus className="w-4 h-4 mr-1" /> Create New Page</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Create New Page</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div>
                <Label className="text-xs font-medium">Page Title</Label>
                <Input placeholder="Enter page title" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} data-testid="input-page-title" />
              </div>
              <div>
                <Label className="text-xs font-medium">URL Slug</Label>
                <Input placeholder="/page-slug" value={formSlug} onChange={(e) => setFormSlug(e.target.value)} data-testid="input-page-slug" />
              </div>
              <div>
                <Label className="text-xs font-medium">Template</Label>
                <Select value={formTemplate} onValueChange={setFormTemplate}>
                  <SelectTrigger data-testid="select-page-template"><SelectValue /></SelectTrigger>
                  <SelectContent>{templates.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium">SEO Title</Label>
                <Input placeholder="SEO optimized title" value={formSeoTitle} onChange={(e) => setFormSeoTitle(e.target.value)} data-testid="input-seo-title" />
              </div>
              <div>
                <Label className="text-xs font-medium">Meta Description</Label>
                <Textarea placeholder="Page meta description for search engines..." rows={3} value={formMetaDesc} onChange={(e) => setFormMetaDesc(e.target.value)} data-testid="input-meta-description" />
              </div>
              <div>
                <Label className="text-xs font-medium">Page Content</Label>
                <Textarea placeholder="Write page content here..." rows={6} value={formContent} onChange={(e) => setFormContent(e.target.value)} data-testid="input-page-content" />
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" data-testid="button-save-draft" onClick={() => handleCreatePage("Draft")}>Save as Draft</Button>
                <Button data-testid="button-publish-page" onClick={() => handleCreatePage("Published")}>Publish Page</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid sm:grid-cols-4 gap-3">
        {pageStats.map((stat) => (
          <Card key={stat.label} className="p-4 text-center" data-testid={`card-${stat.label.toLowerCase().replace(/ /g, '-')}`}>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input placeholder="Search pages by title, slug..." value={searchText} onChange={(e) => setSearchText(e.target.value)} className="pl-8" data-testid="input-search-pages" />
          </div>
          <Select value={templateFilter} onValueChange={setTemplateFilter}>
            <SelectTrigger className="w-40" data-testid="select-filter-template"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="All Templates">All Templates</SelectItem>
              {templates.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-36" data-testid="select-filter-status"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="All Status">All Status</SelectItem>
              <SelectItem value="Published">Published</SelectItem>
              <SelectItem value="Draft">Draft</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <Card>
        <div className="p-4 border-b flex items-center justify-between gap-2 flex-wrap">
          <h3 className="font-semibold text-sm flex items-center gap-2"><Globe className="w-4 h-4 text-primary" /> Website Pages</h3>
          <Badge variant="secondary" className="text-xs">{filteredPages.length} pages</Badge>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8">#</TableHead>
                <TableHead>Page Title</TableHead>
                <TableHead>URL Slug</TableHead>
                <TableHead>Template</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Author</TableHead>
                <TableHead className="text-center">Views</TableHead>
                <TableHead>Modified</TableHead>
                <TableHead className="w-28">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPages.map((page) => (
                <TableRow key={page.id} data-testid={`row-page-${page.id}`}>
                  <TableCell className="text-xs text-muted-foreground">{page.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="text-sm font-medium flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                        {page.title}
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-0.5 truncate max-w-[200px]">{page.seoTitle}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <code className="text-xs bg-muted px-1.5 py-0.5 rounded">{page.slug}</code>
                      <Button size="icon" variant="ghost" className="h-5 w-5" onClick={() => handleCopySlug(page.slug)} data-testid={`button-copy-slug-${page.id}`}><Copy className="w-3 h-3" /></Button>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px]">
                      <Layout className="w-3 h-3 mr-0.5" />{page.template}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={page.status === "Published" ? "secondary" : "outline"} className="text-xs">
                      {page.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs">{page.author}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-1 text-xs">
                      <BarChart3 className="w-3 h-3 text-muted-foreground" />
                      {page.views.toLocaleString()}
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{page.lastModified}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" className="h-7 w-7" data-testid={`button-preview-page-${page.id}`} onClick={() => handlePreview(page)}><ExternalLink className="w-3.5 h-3.5" /></Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7" data-testid={`button-edit-page-${page.id}`} onClick={() => handleEdit(page)}><Pencil className="w-3.5 h-3.5" /></Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" data-testid={`button-delete-page-${page.id}`} onClick={() => handleDelete(page)}><Trash2 className="w-3.5 h-3.5" /></Button>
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
