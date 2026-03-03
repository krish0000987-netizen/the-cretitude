import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Plus,
  Search,
  MapPin,
  Users,
  Star,
  Zap,
  Edit,
  Share2,
  Eye,
  Clock,
  Briefcase,
} from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Job } from "@shared/schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const postJobSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  locations: z.string().min(1, "At least one location is required"),
  salaryMin: z.string().optional(),
  salaryMax: z.string().optional(),
  openings: z.string().default("1"),
  experienceMin: z.string().default("0"),
  experienceMax: z.string().optional(),
  jobType: z.string().default("full_time"),
  skills: z.string().optional(),
  category: z.string().optional(),
});

type PostJobForm = z.infer<typeof postJobSchema>;

export default function EmployerJobs() {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const { data: jobs, isLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
  });

  const form = useForm<PostJobForm>({
    resolver: zodResolver(postJobSchema),
    defaultValues: {
      title: "",
      description: "",
      locations: "",
      salaryMin: "",
      salaryMax: "",
      openings: "1",
      experienceMin: "0",
      experienceMax: "",
      jobType: "full_time",
      skills: "",
      category: "",
    },
  });

  const postJobMutation = useMutation({
    mutationFn: async (values: PostJobForm) => {
      const res = await apiRequest("POST", "/api/jobs", {
        title: values.title,
        description: values.description,
        locations: values.locations.split(",").map((s) => s.trim()),
        salaryMin: values.salaryMin ? parseInt(values.salaryMin) : null,
        salaryMax: values.salaryMax ? parseInt(values.salaryMax) : null,
        openings: parseInt(values.openings),
        experienceMin: parseInt(values.experienceMin),
        experienceMax: values.experienceMax ? parseInt(values.experienceMax) : null,
        jobType: values.jobType,
        skills: values.skills ? values.skills.split(",").map((s) => s.trim()) : [],
        category: values.category || null,
        employerId: "demo-employer",
        companyName: "The Cretitude",
        status: "active",
      });
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Job Posted!", description: "Your job has been published successfully." });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      setOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to post job.", variant: "destructive" });
    },
  });

  const activeJobs = jobs?.filter((j) => j.status === "active") || [];
  const reviewJobs = jobs?.filter((j) => j.status === "under_review") || [];
  const expiredJobs = jobs?.filter((j) => j.status === "expired") || [];

  const filteredJobs = (list: Job[]) =>
    list.filter((j) =>
      !searchQuery || j.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const JobRow = ({ job }: { job: Job }) => (
    <Card className="p-4" data-testid={`card-employer-job-${job.id}`}>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Briefcase className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-sm">{job.title}</h3>
            {job.isBoosted && <Badge variant="default" className="text-xs"><Star className="w-3 h-3 mr-0.5" /> Boosted</Badge>}
            <Badge variant={job.status === "active" ? "secondary" : "outline"} className="text-xs capitalize">
              {job.status?.replace("_", " ")}
            </Badge>
          </div>
          <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.locations?.[0]}</span>
            <span className="flex items-center gap-1"><Users className="w-3 h-3" />{job.applicationsCount || 0} candidates</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.openings} openings</span>
          </div>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <Button size="sm" variant="outline" data-testid={`button-edit-job-${job.id}`} onClick={() => {
            toast({ title: "Edit Job", description: `Editing job: ${job.title}` });
          }}>
            <Edit className="w-3 h-3 mr-1" /> Edit
          </Button>
          <Button size="sm" variant={job.isBoosted ? "default" : "secondary"} data-testid={`button-boost-job-${job.id}`} onClick={() => {
            const newBoosted = !job.isBoosted;
            job.isBoosted = newBoosted;
            toast({ title: newBoosted ? "Job Boosted" : "Boost Removed", description: `Job boosted: ${job.title}` });
            queryClient.setQueryData<Job[]>(["/api/jobs"], (old) =>
              old?.map((j) => j.id === job.id ? { ...j, isBoosted: newBoosted } : j) ?? []
            );
          }}>
            <Zap className="w-3 h-3 mr-1" /> {job.isBoosted ? "Boosted" : "Boost"}
          </Button>
          <Button size="icon" variant="ghost" data-testid={`button-share-job-${job.id}`} onClick={() => {
            const jobLink = `${window.location.origin}/jobs/${job.id}`;
            navigator.clipboard.writeText(jobLink).then(() => {
              toast({ title: "Link Copied", description: "Job link copied to clipboard" });
            }).catch(() => {
              toast({ title: "Link Copied", description: jobLink });
            });
          }}>
            <Share2 className="w-3 h-3" />
          </Button>
          <Button size="icon" variant="ghost" data-testid={`button-view-candidates-${job.id}`} onClick={() => {
            toast({ title: "View Candidates", description: `Viewing candidates for: ${job.title}` });
          }}>
            <Eye className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="p-4 sm:p-6 space-y-6 overflow-y-auto h-full">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" data-testid="text-jobs-title">Jobs</h1>
          <p className="text-sm text-muted-foreground">{jobs?.length || 0} total jobs</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-post-new-job">
              <Plus className="w-4 h-4 mr-2" /> Post New Job
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Post a New Job</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((v) => postJobMutation.mutate(v))} className="space-y-4">
                <FormField control={form.control} name="title" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Title</FormLabel>
                    <FormControl><Input placeholder="e.g. Telecalling Executive" {...field} data-testid="input-job-title" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="description" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl><Textarea placeholder="Job description..." rows={4} {...field} data-testid="input-job-description" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="locations" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Locations (comma separated)</FormLabel>
                    <FormControl><Input placeholder="Delhi, Mumbai, Noida" {...field} data-testid="input-job-locations" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-2 gap-3">
                  <FormField control={form.control} name="salaryMin" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Min Salary</FormLabel>
                      <FormControl><Input type="number" placeholder="15000" {...field} data-testid="input-salary-min" /></FormControl>
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="salaryMax" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Max Salary</FormLabel>
                      <FormControl><Input type="number" placeholder="30000" {...field} data-testid="input-salary-max" /></FormControl>
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <FormField control={form.control} name="openings" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Openings</FormLabel>
                      <FormControl><Input type="number" placeholder="5" {...field} data-testid="input-openings" /></FormControl>
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="jobType" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Job Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-job-type-form"><SelectValue /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="full_time">Full Time</SelectItem>
                          <SelectItem value="part_time">Part Time</SelectItem>
                          <SelectItem value="remote">Remote</SelectItem>
                          <SelectItem value="contract">Contract</SelectItem>
                          <SelectItem value="internship">Internship</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="skills" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skills (comma separated)</FormLabel>
                    <FormControl><Input placeholder="Communication, Sales, Excel" {...field} data-testid="input-skills" /></FormControl>
                  </FormItem>
                )} />
                <FormField control={form.control} name="category" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl><Input placeholder="Telecalling, HR, Sales..." {...field} data-testid="input-category" /></FormControl>
                  </FormItem>
                )} />
                <Button type="submit" className="w-full" disabled={postJobMutation.isPending} data-testid="button-submit-job">
                  {postJobMutation.isPending ? "Posting..." : "Post Job"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search jobs..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-employer-jobs"
        />
      </div>

      <Tabs defaultValue="active">
        <TabsList data-testid="tabs-job-status">
          <TabsTrigger value="active" data-testid="tab-active">Active ({activeJobs.length})</TabsTrigger>
          <TabsTrigger value="review" data-testid="tab-review">Under Review ({reviewJobs.length})</TabsTrigger>
          <TabsTrigger value="expired" data-testid="tab-expired">Expired ({expiredJobs.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="active" className="space-y-3 mt-4">
          {isLoading ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-20" />) :
            filteredJobs(activeJobs).length === 0 ? (
              <Card className="p-8 text-center">
                <Briefcase className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No active jobs</p>
              </Card>
            ) : filteredJobs(activeJobs).map((j) => <JobRow key={j.id} job={j} />)
          }
        </TabsContent>
        <TabsContent value="review" className="space-y-3 mt-4">
          {filteredJobs(reviewJobs).length === 0 ? (
            <Card className="p-8 text-center"><p className="text-sm text-muted-foreground">No jobs under review</p></Card>
          ) : filteredJobs(reviewJobs).map((j) => <JobRow key={j.id} job={j} />)}
        </TabsContent>
        <TabsContent value="expired" className="space-y-3 mt-4">
          {filteredJobs(expiredJobs).length === 0 ? (
            <Card className="p-8 text-center"><p className="text-sm text-muted-foreground">No expired jobs</p></Card>
          ) : filteredJobs(expiredJobs).map((j) => <JobRow key={j.id} job={j} />)}
        </TabsContent>
      </Tabs>
    </div>
  );
}
