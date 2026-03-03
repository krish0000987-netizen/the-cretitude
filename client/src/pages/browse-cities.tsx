import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Search, MapPin, Building2 } from "lucide-react";
import { useState } from "react";
import type { City } from "@shared/schema";

export default function BrowseCities() {
  const [search, setSearch] = useState("");
  const { data: allCities, isLoading } = useQuery<City[]>({ queryKey: ["/api/cities"] });

  const filtered = (allCities || []).filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.state.toLowerCase().includes(search.toLowerCase()));

  const stateGroups: Record<string, City[]> = {};
  filtered.forEach(c => {
    if (!stateGroups[c.state]) stateGroups[c.state] = [];
    stateGroups[c.state].push(c);
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <span className="text-xl font-bold text-[#1a56db] cursor-pointer" data-testid="link-home">THE CRETITUDE</span>
          </Link>
          <div className="flex gap-2">
            <Link href="/jobs"><Button variant="outline" size="sm" data-testid="link-jobs">Browse Jobs</Button></Link>
            <Link href="/login"><Button size="sm" className="bg-[#1a56db]" data-testid="link-login">Login</Button></Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2" data-testid="text-page-title">Explore Jobs Across India</h1>
        <p className="text-muted-foreground mb-6">Browse jobs in {allCities?.length || 30}+ cities with detailed locality-level search</p>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search cities or states..." className="pl-10" value={search}
            onChange={(e) => setSearch(e.target.value)} data-testid="input-search-cities" />
        </div>

        {Object.entries(stateGroups).sort(([a], [b]) => a.localeCompare(b)).map(([state, citiesList]) => (
          <div key={state} className="mb-6">
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2" data-testid={`text-state-${state.replace(/ /g, "-").toLowerCase()}`}>
              <Building2 className="w-5 h-5 text-[#1a56db]" /> {state}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {citiesList.map((city) => (
                <Link key={city.id} href={`/jobs?city=${encodeURIComponent(city.name)}`}>
                  <Card className="p-3 hover:shadow-md transition-shadow cursor-pointer group" data-testid={`card-city-${city.name.toLowerCase().replace(/ /g, "-")}`}>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#1a56db] group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="font-medium text-sm group-hover:text-[#1a56db]">{city.name}</p>
                        <Badge variant="secondary" className="text-xs mt-0.5">{city.jobCount || 0} Jobs</Badge>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        ))}

        {Object.keys(stateGroups).length === 0 && !isLoading && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg">No cities found matching "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
