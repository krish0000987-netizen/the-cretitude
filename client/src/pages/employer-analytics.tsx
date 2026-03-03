import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart3,
  TrendingUp,
  Users,
  Briefcase,
  MapPin,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const overviewStats = [
  { label: "Total Applications", value: "1,247", change: "+12.5%", up: true },
  { label: "Interviews Scheduled", value: "89", change: "+8.3%", up: true },
  { label: "Hired This Month", value: "23", change: "+15.2%", up: true },
  { label: "Avg. Time to Hire", value: "12 days", change: "-2.1%", up: false },
];

const cityWiseData = [
  { city: "Delhi NCR", jobs: 45, candidates: 320, hired: 12 },
  { city: "Mumbai", jobs: 28, candidates: 210, hired: 8 },
  { city: "Bangalore", jobs: 22, candidates: 180, hired: 6 },
  { city: "Noida", jobs: 18, candidates: 150, hired: 5 },
  { city: "Lucknow", jobs: 12, candidates: 95, hired: 4 },
  { city: "Pune", jobs: 10, candidates: 85, hired: 3 },
];

const categoryWiseData = [
  { category: "Telecalling", percentage: 35, count: 450 },
  { category: "Sales & BDM", percentage: 25, count: 320 },
  { category: "HR & Recruitment", percentage: 15, count: 190 },
  { category: "Digital Marketing", percentage: 12, count: 155 },
  { category: "Admin", percentage: 8, count: 100 },
  { category: "IT & Software", percentage: 5, count: 65 },
];

const topSkills = [
  { skill: "Communication", demand: 89 },
  { skill: "Sales", demand: 78 },
  { skill: "Excel", demand: 65 },
  { skill: "Telecalling", demand: 62 },
  { skill: "Digital Marketing", demand: 55 },
  { skill: "Lead Generation", demand: 48 },
  { skill: "Customer Service", demand: 45 },
  { skill: "Data Entry", demand: 38 },
];

export default function EmployerAnalytics() {
  return (
    <div className="p-4 sm:p-6 space-y-6 overflow-y-auto h-full">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold" data-testid="text-analytics-title">Analytics</h1>
        <p className="text-sm text-muted-foreground">Recruitment performance insights</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {overviewStats.map((stat) => (
          <Card key={stat.label} className="p-4" data-testid={`card-stat-${stat.label.toLowerCase().replace(/ /g, '-')}`}>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
            <div className="flex items-center gap-1 mt-1">
              {stat.up ? (
                <ArrowUpRight className="w-3 h-3 text-green-600 dark:text-green-400" />
              ) : (
                <ArrowDownRight className="w-3 h-3 text-green-600 dark:text-green-400" />
              )}
              <span className="text-xs text-green-600 dark:text-green-400">{stat.change}</span>
            </div>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="city">
        <TabsList>
          <TabsTrigger value="city">City-wise</TabsTrigger>
          <TabsTrigger value="category">Category-wise</TabsTrigger>
          <TabsTrigger value="skills">Top Skills</TabsTrigger>
        </TabsList>

        <TabsContent value="city" className="mt-4">
          <Card className="p-4">
            <h3 className="font-semibold text-sm mb-4">City-wise Hiring</h3>
            <div className="space-y-3">
              {cityWiseData.map((city) => (
                <div key={city.city} className="flex items-center gap-4" data-testid={`row-city-${city.city.toLowerCase()}`}>
                  <div className="flex items-center gap-2 w-28 flex-shrink-0">
                    <MapPin className="w-3 h-3 text-muted-foreground" />
                    <span className="text-sm font-medium">{city.city}</span>
                  </div>
                  <div className="flex-1">
                    <div className="h-6 bg-muted rounded-md overflow-visible relative">
                      <div
                        className="h-full bg-primary/20 rounded-md"
                        style={{ width: `${(city.candidates / 320) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground flex-shrink-0">
                    <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{city.jobs}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{city.candidates}</span>
                    <Badge variant="secondary" className="text-xs">{city.hired} hired</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="category" className="mt-4">
          <Card className="p-4">
            <h3 className="font-semibold text-sm mb-4">Category-wise Hiring</h3>
            <div className="space-y-3">
              {categoryWiseData.map((cat) => (
                <div key={cat.category} className="flex items-center gap-4" data-testid={`row-category-${cat.category.toLowerCase()}`}>
                  <span className="text-sm font-medium w-36 flex-shrink-0">{cat.category}</span>
                  <div className="flex-1">
                    <div className="h-5 bg-muted rounded-md overflow-visible relative">
                      <div
                        className="h-full bg-primary rounded-md flex items-center justify-end pr-2"
                        style={{ width: `${cat.percentage}%` }}
                      >
                        <span className="text-[10px] text-primary-foreground font-medium">{cat.percentage}%</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground w-16 text-right flex-shrink-0">{cat.count} jobs</span>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="skills" className="mt-4">
          <Card className="p-4">
            <h3 className="font-semibold text-sm mb-4">Top Skills in Demand</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {topSkills.map((skill, idx) => (
                <div key={skill.skill} className="flex items-center gap-3" data-testid={`row-skill-${skill.skill.toLowerCase()}`}>
                  <span className="text-xs text-muted-foreground w-5">{idx + 1}</span>
                  <span className="text-sm font-medium w-36 flex-shrink-0">{skill.skill}</span>
                  <div className="flex-1">
                    <div className="h-3 bg-muted rounded-md overflow-visible">
                      <div
                        className="h-full bg-primary/30 rounded-md"
                        style={{ width: `${skill.demand}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground flex-shrink-0">{skill.demand}%</span>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
