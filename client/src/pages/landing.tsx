import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Search,
  MapPin,
  Briefcase,
  Users,
  Building2,
  TrendingUp,
  Zap,
  ArrowRight,
  Star,
  ChevronRight,
  Phone,
  MessageCircle,
  Globe,
  Shield,
  BarChart3,
  Brain,
  Sun,
  Moon,
  Check,
  Crown,
  Rocket,
  Gem,
} from "lucide-react";
import { Link } from "wouter";
import { useTheme } from "@/components/theme-provider";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Job } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

const stats = [
  { label: "Active Jobs", value: "12,500+", icon: Briefcase },
  { label: "Companies", value: "3,200+", icon: Building2 },
  { label: "Job Seekers", value: "500K+", icon: Users },
  { label: "Placements", value: "45K+", icon: TrendingUp },
];

const categories = [
  { name: "Telecalling", count: 2450, icon: Phone },
  { name: "Digital Marketing", count: 1820, icon: Globe },
  { name: "HR & Recruitment", count: 1340, icon: Users },
  { name: "Sales & BDM", count: 3100, icon: BarChart3 },
  { name: "IT & Software", count: 4200, icon: Brain },
  { name: "Admin & Back Office", count: 980, icon: Shield },
];

const features = [
  {
    title: "AI-Powered Matching",
    description: "Our AI engine matches candidates with jobs based on skills, experience, and preferences.",
    icon: Brain,
  },
  {
    title: "WhatsApp Integration",
    description: "Apply via WhatsApp, get instant confirmations, and chat with employers directly.",
    icon: MessageCircle,
  },
  {
    title: "Recruiter CRM",
    description: "Full CRM system with kanban pipelines, bulk actions, and team management.",
    icon: Users,
  },
  {
    title: "Location-Based Search",
    description: "Find jobs near you with area-level precision across multiple cities and states.",
    icon: MapPin,
  },
];

const subscriptionPlans = [
  {
    name: "Free",
    price: 0,
    period: "",
    credits: 50,
    icon: Zap,
    color: "text-gray-600 dark:text-gray-400",
    bgColor: "bg-gray-100 dark:bg-gray-800",
    features: ["5 Job Posts/month", "10 Candidate Unlocks", "Basic Search Filters", "Email Support"],
    popular: false,
  },
  {
    name: "Silver",
    price: 2999,
    period: "/month",
    credits: 500,
    icon: Rocket,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-950",
    features: ["25 Job Posts/month", "100 Candidate Unlocks", "Advanced Search & Filters", "WhatsApp Campaigns", "Priority Support"],
    popular: false,
  },
  {
    name: "Gold",
    price: 7999,
    period: "/month",
    credits: 2000,
    icon: Crown,
    color: "text-yellow-600 dark:text-yellow-400",
    bgColor: "bg-yellow-50 dark:bg-yellow-950",
    features: ["Unlimited Job Posts", "500 Candidate Unlocks", "AI Matching Engine", "Bulk Actions & Exports", "Team Management", "Dedicated Account Manager"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: 19999,
    period: "/month",
    credits: 10000,
    icon: Gem,
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50 dark:bg-purple-950",
    features: ["Everything in Gold", "Unlimited Unlocks", "API Access", "Custom CRM & White Label", "SLA Support", "Multi-Branch Management"],
    popular: false,
  },
];

function JobCardSkeleton() {
  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <Skeleton className="w-10 h-10 rounded-md" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
          <div className="flex gap-2 mt-2">
            <Skeleton className="h-5 w-16" />
            <Skeleton className="h-5 w-20" />
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function Landing() {
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();

  const { data: featuredJobs, isLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs/featured"],
  });

  const handleSubscribe = async (plan: typeof subscriptionPlans[0]) => {
    if (plan.price === 0) {
      toast({ title: "Free Plan", description: "You're already on the Free plan! Sign up to get started." });
      return;
    }

    try {
      const res = await apiRequest("POST", "/api/razorpay/create-order", {
        amount: plan.price,
        planName: plan.name,
      });
      const order = await res.json();

      if (!order.success) {
        toast({ title: "Error", description: order.message || "Could not create order. Please try again.", variant: "destructive" });
        return;
      }

      const options = {
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        name: "THE CRETITUDE",
        description: `${plan.name} Plan - ${plan.credits.toLocaleString()} credits/month`,
        order_id: order.order_id,
        handler: async (response: any) => {
          try {
            const verifyRes = await apiRequest("POST", "/api/razorpay/verify-payment", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              planName: plan.name,
            });
            const result = await verifyRes.json();
            if (result.success) {
              toast({ title: "Payment Successful!", description: `You've subscribed to the ${plan.name} plan. Welcome aboard!` });
            } else {
              toast({ title: "Verification Failed", description: "Payment could not be verified. Contact support.", variant: "destructive" });
            }
          } catch {
            toast({ title: "Error", description: "Payment verification failed. Contact support.", variant: "destructive" });
          }
        },
        prefill: { name: "", email: "", contact: "" },
        theme: { color: "#3b82f6" },
        modal: { ondismiss: () => toast({ title: "Payment Cancelled", description: "You cancelled the payment process." }) },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch {
      toast({ title: "Error", description: "Could not initiate payment. Please try again later.", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 h-14">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-sm tracking-tight hidden sm:block">THE CRETITUDE</span>
            </Link>
            <div className="flex items-center gap-1 flex-wrap">
              <Link href="/jobs">
                <Button variant="ghost" size="sm" data-testid="nav-find-jobs">Find Jobs</Button>
              </Link>
              <Link href="/employer">
                <Button variant="ghost" size="sm" data-testid="nav-for-employers">For Employers</Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" data-testid="nav-my-dashboard">My Dashboard</Button>
              </Link>
              <Button size="icon" variant="ghost" onClick={toggleTheme} data-testid="button-theme-toggle">
                {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </Button>
              <Link href="/employer">
                <Button size="sm" data-testid="button-get-started">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative py-16 sm:py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/3 dark:from-primary/10 dark:to-primary/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <Zap className="w-3 h-3 mr-1" /> AI-Powered Recruitment Platform
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Hire Smarter with{" "}
              <span className="text-primary">India's Most Powerful</span>{" "}
              Job Portal
            </h1>
            <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
              The Cretitude connects top talent with leading companies through AI matching,
              WhatsApp integration, and a full recruiter CRM — built for scale.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Job title, skills, or company..."
                  className="pl-9"
                  data-testid="input-job-search"
                />
              </div>
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="City or location..."
                  className="pl-9"
                  data-testid="input-location-search"
                />
              </div>
              <Link href="/jobs">
                <Button className="w-full sm:w-auto" data-testid="button-search-jobs">
                  Search Jobs
                </Button>
              </Link>
            </div>
            <div className="mt-4 flex items-center justify-center gap-4 flex-wrap text-xs text-muted-foreground">
              <span>Popular:</span>
              {["Telecalling", "HR Hiring", "Digital Marketing", "Sales"].map((t) => (
                <Link key={t} href="/jobs">
                  <Badge variant="outline" className="cursor-pointer text-xs">{t}</Badge>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 border-y bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3" data-testid={`stat-${stat.label.toLowerCase().replace(' ', '-')}`}>
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">Featured Jobs</h2>
              <p className="text-sm text-muted-foreground mt-1">Latest opportunities from top companies</p>
            </div>
            <Link href="/jobs">
              <Button variant="ghost" size="sm" data-testid="button-view-all-jobs">
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => <JobCardSkeleton key={i} />)
            ) : (
              featuredJobs?.slice(0, 6).map((job) => (
                <Link key={job.id} href={`/jobs/${job.id}`}>
                  <Card className="p-4 hover-elevate cursor-pointer transition-all" data-testid={`card-job-${job.id}`}>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">{job.title}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{job.companyName}</p>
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
                        <div className="flex items-center justify-between gap-2 mt-3">
                          <span className="text-xs text-muted-foreground">{job.openings} openings</span>
                          {job.isBoosted && (
                            <Badge variant="default" className="text-xs">
                              <Star className="w-3 h-3 mr-0.5" /> Featured
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-xl sm:text-2xl font-bold">Browse by Category</h2>
            <p className="text-sm text-muted-foreground mt-1">Explore opportunities across industries</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {categories.map((cat) => (
              <Link key={cat.name} href="/jobs">
                <Card className="p-4 hover-elevate cursor-pointer text-center" data-testid={`card-category-${cat.name.toLowerCase()}`}>
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mx-auto mb-2">
                    <cat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xs font-semibold">{cat.name}</h3>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{cat.count.toLocaleString()} jobs</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-xl sm:text-2xl font-bold">Why The Cretitude?</h2>
            <p className="text-sm text-muted-foreground mt-1">Built for modern recruitment at scale</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature) => (
              <Card key={feature.title} className="p-5" data-testid={`card-feature-${feature.title.toLowerCase().replace(/ /g, '-')}`}>
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-3">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-muted/30" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Badge variant="secondary" className="mb-3">
              <Crown className="w-3 h-3 mr-1" /> Pricing Plans
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold">Choose Your Perfect Plan</h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-lg mx-auto">
              Scale your hiring with flexible plans. Start free and upgrade as you grow. All plans include GST.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {subscriptionPlans.map((plan) => (
              <Card
                key={plan.name}
                className={`p-5 relative flex flex-col ${plan.popular ? "ring-2 ring-primary shadow-lg scale-[1.02]" : ""}`}
                data-testid={`card-pricing-${plan.name.toLowerCase()}`}
              >
                {plan.popular && (
                  <Badge variant="default" className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-xs px-3">
                    Most Popular
                  </Badge>
                )}
                <div className={`w-11 h-11 rounded-lg ${plan.bgColor} flex items-center justify-center mb-3`}>
                  <plan.icon className={`w-5 h-5 ${plan.color}`} />
                </div>
                <h3 className="font-bold text-lg">{plan.name}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold">
                    {plan.price === 0 ? "Free" : `₹${plan.price.toLocaleString()}`}
                  </span>
                  {plan.period && <span className="text-sm text-muted-foreground">{plan.period}</span>}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{plan.credits.toLocaleString()} credits/month</p>
                <ul className="mt-4 space-y-2.5 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full mt-5"
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => handleSubscribe(plan)}
                  data-testid={`button-subscribe-${plan.name.toLowerCase()}`}
                >
                  {plan.price === 0 ? "Get Started Free" : `Subscribe - ₹${plan.price.toLocaleString()}`}
                </Button>
              </Card>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-6">
            Secure payments powered by Razorpay. Cancel anytime. All plans include 24/7 platform access.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold">Ready to Transform Your Hiring?</h2>
          <p className="mt-2 text-sm opacity-90 max-w-lg mx-auto">
            Join thousands of companies using The Cretitude to hire faster, smarter, and at scale.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
            <Link href="/employer">
              <Button variant="secondary" size="lg" data-testid="button-start-hiring">
                Start Hiring <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/jobs">
              <Button variant="outline" size="lg" className="bg-transparent border-primary-foreground/30 text-primary-foreground" data-testid="button-find-job">
                Find a Job
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="py-8 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-4 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-bold text-sm">THE CRETITUDE</span>
              </div>
              <p className="text-xs text-muted-foreground">India's most powerful AI-powered job portal and recruiter CRM system.</p>
            </div>
            <div>
              <h4 className="font-semibold text-xs mb-2">For Job Seekers</h4>
              <ul className="space-y-1 text-xs text-muted-foreground">
                <li>Browse Jobs</li>
                <li>Job Alerts</li>
                <li>Resume Builder</li>
                <li>Career Resources</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-xs mb-2">For Employers</h4>
              <ul className="space-y-1 text-xs text-muted-foreground">
                <li>Post a Job</li>
                <li>Browse Candidates</li>
                <li>Pricing Plans</li>
                <li>CRM System</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-xs mb-2">Company</h4>
              <ul className="space-y-1 text-xs text-muted-foreground">
                <li>About Us</li>
                <li>Contact</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-4 border-t text-center">
            <p className="text-xs text-muted-foreground">2026 The Cretitude. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
