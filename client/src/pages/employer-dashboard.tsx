import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import {
  Briefcase,
  Users,
  CreditCard,
  TrendingUp,
  Eye,
  Clock,
  Zap,
  Star,
  MessageCircle,
  Phone,
  ArrowUpRight,
  Plus,
} from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Job } from "@shared/schema";

const kpiCards = [
  { label: "Live Jobs", value: "12", change: "+3", icon: Briefcase, color: "text-primary" },
  { label: "Under Review", value: "4", change: "-1", icon: Clock, color: "text-yellow-600 dark:text-yellow-400" },
  { label: "Credits Balance", value: "2,450", change: "+500", icon: CreditCard, color: "text-green-600 dark:text-green-400" },
  { label: "Pending Candidates", value: "87", change: "+12", icon: Users, color: "text-purple-600 dark:text-purple-400" },
  { label: "Total Hired", value: "156", change: "+8", icon: TrendingUp, color: "text-emerald-600 dark:text-emerald-400" },
  { label: "Conversion Rate", value: "34%", change: "+2.1%", icon: ArrowUpRight, color: "text-blue-600 dark:text-blue-400" },
];

export default function EmployerDashboard() {
  const { data: jobs, isLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
  });

  return (
    <div className="p-4 sm:p-6 space-y-6 overflow-y-auto h-full">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" data-testid="text-dashboard-title">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back! Here's your recruitment overview.</p>
        </div>
        <Link href="/employer/jobs">
          <Button data-testid="button-post-job">
            <Plus className="w-4 h-4 mr-2" /> Post Job
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {kpiCards.map((kpi) => (
          <Card key={kpi.label} className="p-4" data-testid={`card-kpi-${kpi.label.toLowerCase().replace(/ /g, '-')}`}>
            <div className="flex items-center justify-between gap-1 mb-2">
              <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              <Badge variant="secondary" className="text-xs text-green-700 dark:text-green-300">
                {kpi.change}
              </Badge>
            </div>
            <p className="text-2xl font-bold">{kpi.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{kpi.label}</p>
          </Card>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-semibold">Live Job Listings</h2>
          <Link href="/employer/jobs">
            <Button variant="ghost" size="sm" data-testid="button-view-all-employer-jobs">View All</Button>
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="p-4">
                <Skeleton className="h-5 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2 mb-3" />
                <Skeleton className="h-8 w-full" />
              </Card>
            ))
          ) : (
            jobs?.slice(0, 6).map((job) => (
              <Card key={job.id} className="p-4" data-testid={`card-live-job-${job.id}`}>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">{job.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {job.locations?.[0]} {job.locations && job.locations.length > 1 ? `+${job.locations.length - 1}` : ""}
                    </p>
                  </div>
                  {job.isBoosted && (
                    <Badge variant="default" className="text-xs flex-shrink-0">
                      <Star className="w-3 h-3 mr-0.5" /> Boosted
                    </Badge>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <Eye className="w-3 h-3 text-muted-foreground" />
                    <span className="text-muted-foreground">To Review:</span>
                    <span className="font-medium">{job.applicationsCount || 0}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3 h-3 text-muted-foreground" />
                    <span className="text-muted-foreground">New:</span>
                    <span className="font-medium">{job.newCandidates || 0}</span>
                  </div>
                </div>

                <Progress value={Math.min((job.applicationsCount || 0) * 5, 100)} className="h-1.5 mb-3" />

                <div className="flex items-center gap-1.5">
                  <Link href={`/employer/candidates`}>
                    <Button variant="outline" size="sm" className="flex-1 text-xs" data-testid={`button-review-${job.id}`}>
                      <Eye className="w-3 h-3 mr-1" /> Review
                    </Button>
                  </Link>
                  <Button variant="secondary" size="sm" className="text-xs" data-testid={`button-boost-${job.id}`}>
                    <Zap className="w-3 h-3 mr-1" /> Boost
                  </Button>
                  <Button variant="ghost" size="icon" className="flex-shrink-0" data-testid={`button-whatsapp-${job.id}`}>
                    <MessageCircle className="w-3 h-3" />
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="p-4">
          <h3 className="font-semibold text-sm mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/employer/jobs">
              <Button variant="outline" className="w-full justify-start text-xs" data-testid="button-quick-post-job">
                <Plus className="w-3 h-3 mr-2" /> Post New Job
              </Button>
            </Link>
            <Link href="/employer/candidates">
              <Button variant="outline" className="w-full justify-start text-xs" data-testid="button-quick-candidates">
                <Users className="w-3 h-3 mr-2" /> View Candidates
              </Button>
            </Link>
            <Button variant="outline" className="w-full justify-start text-xs" data-testid="button-quick-whatsapp">
              <MessageCircle className="w-3 h-3 mr-2" /> WhatsApp Campaign
            </Button>
            <Button variant="outline" className="w-full justify-start text-xs" data-testid="button-quick-call">
              <Phone className="w-3 h-3 mr-2" /> Call List
            </Button>
          </div>
        </Card>
        <Card className="p-4">
          <h3 className="font-semibold text-sm mb-3">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { text: "New candidate applied for Telecalling Executive", time: "2m ago" },
              { text: "Job 'HR Intern' approved by admin", time: "15m ago" },
              { text: "5 new leads imported from Meta Ads", time: "1h ago" },
              { text: "Team member Priya shortlisted 3 candidates", time: "2h ago" },
            ].map((activity, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs">{activity.text}</p>
                  <p className="text-[10px] text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
