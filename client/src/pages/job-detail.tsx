import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Briefcase,
  Clock,
  Building2,
  IndianRupee,
  Users,
  Star,
  Share2,
  Heart,
  MessageCircle,
  ChevronLeft,
  Zap,
  Sun,
  Moon,
  Calendar,
  GraduationCap,
} from "lucide-react";
import { Link, useParams } from "wouter";
import { useTheme } from "@/components/theme-provider";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Job } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function JobDetail() {
  const { theme, toggleTheme } = useTheme();
  const params = useParams<{ id: string }>();
  const { toast } = useToast();

  const { data: job, isLoading } = useQuery<Job>({
    queryKey: ["/api/jobs", params.id],
  });

  const applyMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", `/api/jobs/${params.id}/apply`, {
        userId: "demo-user",
        resumeUrl: "",
      });
      return res.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Application Submitted!",
        description: `Your application #${data.applicationNumber} has been received.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs", params.id] });
    },
    onError: () => {
      toast({
        title: "Already Applied",
        description: "You have already applied for this position.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b h-14" />
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <h2 className="text-lg font-semibold">Job Not Found</h2>
          <Link href="/jobs"><Button variant="ghost" className="mt-3">Back to Jobs</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between gap-2 h-14">
            <div className="flex items-center gap-2">
              <Link href="/jobs">
                <Button variant="ghost" size="icon" data-testid="button-back-jobs">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/" className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-bold text-sm hidden sm:block">THE CRETITUDE</span>
              </Link>
            </div>
            <div className="flex items-center gap-1">
              <Button size="icon" variant="ghost" onClick={toggleTheme}>
                {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="w-14 h-14 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Building2 className="w-7 h-7 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold" data-testid="text-job-title">{job.title}</h1>
                <p className="text-sm text-muted-foreground mt-1">{job.companyName}</p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <Button size="icon" variant="ghost" data-testid="button-save-job">
                  <Heart className="w-4 h-4" />
                </Button>
                <Button size="icon" variant="ghost" data-testid="button-share-job">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              {job.locations?.map((loc) => (
                <Badge key={loc} variant="outline" className="text-xs">
                  <MapPin className="w-3 h-3 mr-1" />{loc}
                </Badge>
              ))}
              <Badge variant="outline" className="text-xs capitalize">
                <Briefcase className="w-3 h-3 mr-1" />{job.jobType?.replace("_", " ")}
              </Badge>
              {job.isBoosted && (
                <Badge variant="default" className="text-xs">
                  <Star className="w-3 h-3 mr-0.5" /> Featured
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mt-6">
          <Card className="p-3 flex items-center gap-3">
            <IndianRupee className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Salary</p>
              <p className="text-sm font-semibold">
                {job.salaryMin && job.salaryMax
                  ? `${(job.salaryMin / 1000).toFixed(0)}K - ${(job.salaryMax / 1000).toFixed(0)}K / month`
                  : "Not Disclosed"}
              </p>
            </div>
          </Card>
          <Card className="p-3 flex items-center gap-3">
            <GraduationCap className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Experience</p>
              <p className="text-sm font-semibold">
                {job.experienceMin || 0} - {job.experienceMax || 5} years
              </p>
            </div>
          </Card>
          <Card className="p-3 flex items-center gap-3">
            <Users className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Openings</p>
              <p className="text-sm font-semibold">{job.openings} positions</p>
            </div>
          </Card>
        </div>

        <div className="mt-6 flex gap-3 flex-wrap">
          <Button
            className="flex-1 sm:flex-none"
            onClick={() => applyMutation.mutate()}
            disabled={applyMutation.isPending}
            data-testid="button-apply-now"
          >
            {applyMutation.isPending ? "Applying..." : "Apply Now"}
          </Button>
          <Button variant="outline" className="flex-1 sm:flex-none" data-testid="button-whatsapp-apply">
            <MessageCircle className="w-4 h-4 mr-2" /> Chat on WhatsApp
          </Button>
        </div>

        <Separator className="my-6" />

        <div className="space-y-6">
          <div>
            <h2 className="font-semibold text-lg mb-3">Job Description</h2>
            <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line" data-testid="text-job-description">
              {job.description}
            </div>
          </div>

          {job.skills && job.skills.length > 0 && (
            <div>
              <h2 className="font-semibold text-lg mb-3">Required Skills</h2>
              <div className="flex gap-2 flex-wrap">
                {job.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" data-testid={`badge-skill-${skill}`}>{skill}</Badge>
                ))}
              </div>
            </div>
          )}

          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{job.companyName}</h3>
                <p className="text-xs text-muted-foreground">{job.category || "Recruitment"}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Posted {job.createdAt ? new Date(job.createdAt).toLocaleDateString("en-IN") : "Recently"}
              </span>
              {job.applicationsCount && job.applicationsCount > 0 && (
                <span>{job.applicationsCount} applicants</span>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
