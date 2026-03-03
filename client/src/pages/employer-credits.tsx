import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  CreditCard,
  Zap,
  Check,
  ArrowRight,
  TrendingUp,
  Eye,
  Briefcase,
  MessageCircle,
  Star,
} from "lucide-react";

const plans = [
  {
    name: "Free",
    price: 0,
    credits: 50,
    features: ["5 Job Posts/month", "10 Candidate Unlocks", "Basic Search", "Email Support"],
    current: false,
  },
  {
    name: "Silver",
    price: 2999,
    credits: 500,
    features: ["25 Job Posts/month", "100 Candidate Unlocks", "Advanced Search", "WhatsApp Campaigns", "Priority Support"],
    current: false,
  },
  {
    name: "Gold",
    price: 7999,
    credits: 2000,
    features: ["Unlimited Job Posts", "500 Candidate Unlocks", "AI Matching", "Bulk Actions", "Team Management", "Dedicated Manager"],
    current: true,
    popular: true,
  },
  {
    name: "Enterprise",
    price: 19999,
    credits: 10000,
    features: ["Everything in Gold", "Unlimited Unlocks", "API Access", "Custom CRM", "White Label", "SLA Support", "Multi-Branch"],
    current: false,
  },
];

const creditUsage = [
  { action: "Post a Job", cost: 10, icon: Briefcase },
  { action: "Unlock Contact", cost: 5, icon: Eye },
  { action: "Boost Job (24h)", cost: 50, icon: Zap },
  { action: "Featured Listing", cost: 100, icon: Star },
  { action: "WhatsApp Campaign", cost: 25, icon: MessageCircle },
];

export default function EmployerCredits() {
  return (
    <div className="p-4 sm:p-6 space-y-6 overflow-y-auto h-full">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold" data-testid="text-credits-title">Credits & Subscription</h1>
        <p className="text-sm text-muted-foreground">Manage your plan and credits</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">Credits Balance</span>
          </div>
          <p className="text-3xl font-bold">2,450</p>
          <Progress value={49} className="h-1.5 mt-2" />
          <p className="text-xs text-muted-foreground mt-1">2,450 / 5,000 credits used this cycle</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
            <span className="text-sm text-muted-foreground">Current Plan</span>
          </div>
          <p className="text-3xl font-bold">Gold</p>
          <p className="text-xs text-muted-foreground mt-1">Renews on Mar 15, 2026</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            <span className="text-sm text-muted-foreground">Credits Used Today</span>
          </div>
          <p className="text-3xl font-bold">45</p>
          <p className="text-xs text-muted-foreground mt-1">15 unlocks, 2 boosts, 1 campaign</p>
        </Card>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Subscription Plans</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`p-4 relative ${plan.popular ? "ring-2 ring-primary" : ""}`}
              data-testid={`card-plan-${plan.name.toLowerCase()}`}
            >
              {plan.popular && (
                <Badge variant="default" className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs">
                  Most Popular
                </Badge>
              )}
              <h3 className="font-bold text-lg">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-2xl font-bold">
                  {plan.price === 0 ? "Free" : `₹${plan.price.toLocaleString()}`}
                </span>
                {plan.price > 0 && <span className="text-xs text-muted-foreground">/month</span>}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{plan.credits.toLocaleString()} credits/month</p>
              <ul className="mt-4 space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-xs">
                    <Check className="w-3 h-3 text-green-600 dark:text-green-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full mt-4"
                variant={plan.current ? "secondary" : "default"}
                disabled={plan.current}
                data-testid={`button-select-plan-${plan.name.toLowerCase()}`}
              >
                {plan.current ? "Current Plan" : "Upgrade"}
              </Button>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Credit Usage Guide</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {creditUsage.map((item) => (
            <Card key={item.action} className="p-3 flex items-center gap-3" data-testid={`card-credit-usage-${item.action.toLowerCase().replace(/ /g, '-')}`}>
              <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-xs font-medium">{item.action}</p>
                <p className="text-sm font-bold text-primary">{item.cost} credits</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
