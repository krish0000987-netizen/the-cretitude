import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Briefcase,
  Heart,
  Calendar,
  FileText,
  User,
  Shield,
  Star,
  MapPin,
  Clock,
  ChevronLeft,
  Zap,
  Sun,
  Moon,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { Link } from "wouter";
import { useTheme } from "@/components/theme-provider";
import { useQuery } from "@tanstack/react-query";
import type { Job } from "@shared/schema";

const profileSections = [
  { label: "Basic Info", complete: true },
  { label: "Skills", complete: true },
  { label: "Education", complete: true },
  { label: "Resume", complete: false },
  { label: "KYC", complete: false },
];

const appliedJobs = [
  { title: "Telecalling Executive", company: "The Cretitude", status: "Interview", appNo: "APP-MK3X9P", date: "Feb 20" },
  { title: "Digital Marketing Executive", company: "LeadMax Digital", status: "Shortlisted", appNo: "APP-NL4Y0Q", date: "Feb 18" },
  { title: "HR Intern", company: "The Cretitude", status: "New", appNo: "APP-OM5Z1R", date: "Feb 15" },
  { title: "Customer Support Executive", company: "QuickHire India", status: "To Review", appNo: "APP-PN6A2S", date: "Feb 12" },
];

const statusColors: Record<string, string> = {
  "New": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  "To Review": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  "Shortlisted": "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  "Interview": "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  "Hired": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  "Rejected": "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
};

export default function SeekerDashboard() {
  const { theme, toggleTheme } = useTheme();
  const profileStrength = 65;

  const { data: recommendedJobs, isLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs/featured"],
  });

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between gap-2 h-14">
            <div className="flex items-center gap-2">
              <Link href="/">
                <Button variant="ghost" size="icon" data-testid="button-back-home">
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
              <Link href="/jobs">
                <Button variant="ghost" size="sm" data-testid="nav-browse-jobs">Browse Jobs</Button>
              </Link>
              <Button size="icon" variant="ghost" onClick={toggleTheme}>
                {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold" data-testid="text-seeker-title">My Dashboard</h1>
            <p className="text-sm text-muted-foreground">Track your applications and manage your profile</p>
          </div>
          <Link href="/jobs">
            <Button data-testid="button-search-new-jobs">
              <Briefcase className="w-4 h-4 mr-2" /> Search New Jobs
            </Button>
          </Link>
        </div>

        <div className="grid sm:grid-cols-4 gap-3">
          <Card className="p-4" data-testid="card-kpi-applied">
            <div className="flex items-center gap-2 mb-2">
              <Briefcase className="w-5 h-5 text-primary" />
              <span className="text-xs text-muted-foreground">Applied</span>
            </div>
            <p className="text-2xl font-bold">{appliedJobs.length}</p>
          </Card>
          <Card className="p-4" data-testid="card-kpi-saved">
            <div className="flex items-center gap-2 mb-2">
              <Heart className="w-5 h-5 text-red-500" />
              <span className="text-xs text-muted-foreground">Saved</span>
            </div>
            <p className="text-2xl font-bold">7</p>
          </Card>
          <Card className="p-4" data-testid="card-kpi-interviews">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-orange-500" />
              <span className="text-xs text-muted-foreground">Interviews</span>
            </div>
            <p className="text-2xl font-bold">1</p>
          </Card>
          <Card className="p-4" data-testid="card-kpi-offers">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-5 h-5 text-green-500" />
              <span className="text-xs text-muted-foreground">Offers</span>
            </div>
            <p className="text-2xl font-bold">0</p>
          </Card>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <Card className="p-4 sm:col-span-1" data-testid="card-profile-strength">
            <div className="flex items-center gap-2 mb-3">
              <User className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-sm">Profile Strength</h3>
            </div>
            <div className="flex items-center gap-3 mb-3">
              <div className="relative w-16 h-16">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="hsl(var(--muted))"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="3"
                    strokeDasharray={`${profileStrength}, 100`}
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">{profileStrength}%</span>
              </div>
              <div className="text-xs text-muted-foreground">
                Complete your profile to get better job matches
              </div>
            </div>
            <div className="space-y-2">
              {profileSections.map((s) => (
                <div key={s.label} className="flex items-center gap-2 text-xs">
                  {s.complete ? (
                    <CheckCircle className="w-3 h-3 text-green-600 dark:text-green-400" />
                  ) : (
                    <AlertCircle className="w-3 h-3 text-yellow-600 dark:text-yellow-400" />
                  )}
                  <span className={s.complete ? "" : "text-muted-foreground"}>{s.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                <Shield className="w-3 h-3 mr-0.5" /> KYC: Pending
              </Badge>
            </div>
          </Card>

          <div className="sm:col-span-2 space-y-4">
            <Tabs defaultValue="applied">
              <TabsList>
                <TabsTrigger value="applied" data-testid="tab-applied-jobs">Applied ({appliedJobs.length})</TabsTrigger>
                <TabsTrigger value="saved" data-testid="tab-saved-jobs">Saved (7)</TabsTrigger>
                <TabsTrigger value="interviews" data-testid="tab-interviews">Interviews (1)</TabsTrigger>
              </TabsList>

              <TabsContent value="applied" className="space-y-2 mt-3">
                {appliedJobs.map((job) => (
                  <Card key={job.appNo} className="p-3 hover-elevate cursor-pointer" data-testid={`card-applied-${job.appNo}`}>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Briefcase className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold">{job.title}</h4>
                          <p className="text-xs text-muted-foreground">{job.company}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusColors[job.status]}`}>
                          {job.status}
                        </span>
                        <div className="text-right hidden sm:block">
                          <p className="text-[10px] text-muted-foreground">{job.appNo}</p>
                          <p className="text-[10px] text-muted-foreground">{job.date}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="saved" className="mt-3">
                <Card className="p-8 text-center">
                  <Heart className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">7 saved jobs</p>
                  <Link href="/jobs">
                    <Button variant="ghost" size="sm" className="mt-2">Browse More Jobs</Button>
                  </Link>
                </Card>
              </TabsContent>

              <TabsContent value="interviews" className="mt-3">
                <Card className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-md bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold">Telecalling Executive</h4>
                      <p className="text-xs text-muted-foreground">The Cretitude - Feb 25, 2026 at 11:00 AM</p>
                    </div>
                    <Badge variant="default" className="text-xs">Upcoming</Badge>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-lg font-semibold">Recommended for You</h2>
            <Link href="/jobs">
              <Button variant="ghost" size="sm" data-testid="button-view-all-recommended">View All</Button>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="p-4"><Skeleton className="h-20" /></Card>
              ))
            ) : (
              recommendedJobs?.slice(0, 3).map((job) => (
                <Link key={job.id} href={`/jobs/${job.id}`}>
                  <Card className="p-4 hover-elevate cursor-pointer" data-testid={`card-recommended-${job.id}`}>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">{job.title}</h3>
                        <p className="text-xs text-muted-foreground">{job.companyName}</p>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          {job.locations?.[0] && (
                            <Badge variant="outline" className="text-xs">
                              <MapPin className="w-3 h-3 mr-1" />{job.locations[0]}
                            </Badge>
                          )}
                          {job.salaryMin && job.salaryMax && (
                            <Badge variant="secondary" className="text-xs">
                              {(job.salaryMin / 1000).toFixed(0)}K-{(job.salaryMax / 1000).toFixed(0)}K
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-1 mt-2">
                          {job.skills?.slice(0, 2).map((s) => (
                            <Badge key={s} variant="outline" className="text-[10px] px-1">{s}</Badge>
                          ))}
                          <Badge variant="secondary" className="text-xs">
                            <Star className="w-3 h-3 mr-0.5" /> 90% match
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
