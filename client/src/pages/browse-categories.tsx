import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Search, ArrowRight, Truck, Car, Package, Factory, Briefcase, Home, Shield, Paintbrush, Wrench, Snowflake, Scissors, UtensilsCrossed, Heart, GraduationCap, Keyboard, PhoneCall, Headphones, TrendingUp, Megaphone, BarChart, PenTool, MapPin, Store, Banknote, Users, BookOpen, Video, Palette, Monitor, Cpu, Zap, Hammer, Droplets, Settings, Compass, Calculator, Scale, Shirt, ArrowLeft } from "lucide-react";
import { useState } from "react";
import type { Category } from "@shared/schema";

const iconMap: Record<string, any> = {
  Truck, Car, Package, Factory, Briefcase, Home, Shield, Paintbrush, Wrench, Snowflake,
  Scissors, UtensilsCrossed, Heart, GraduationCap, Keyboard, PhoneCall, Headphones,
  TrendingUp, Megaphone, BarChart, PenTool, MapPin, Store, Banknote, Users, BookOpen,
  Video, Palette, Monitor, Cpu, Zap, Hammer, Droplets, Settings, Compass, Calculator,
  Scale, Shirt, HardHat: Wrench, ChefHat: UtensilsCrossed, Flower2: Heart,
  Stethoscope: Heart, FlaskConical: Briefcase, PartyPopper: GraduationCap,
  DoorOpen: Home,
};

export default function BrowseCategories() {
  const [search, setSearch] = useState("");
  const { data: cats, isLoading } = useQuery<Category[]>({ queryKey: ["/api/categories"] });

  const filtered = (cats || []).filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <span className="text-xl font-bold text-[#1a56db] cursor-pointer" data-testid="link-home">THE CRETITUDE</span>
            </Link>
          </div>
          <div className="flex gap-2">
            <Link href="/jobs"><Button variant="outline" size="sm" data-testid="link-jobs">Browse Jobs</Button></Link>
            <Link href="/login"><Button size="sm" className="bg-[#1a56db]" data-testid="link-login">Login</Button></Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2" data-testid="text-page-title">Browse Jobs By Category</h1>
        <p className="text-muted-foreground mb-6">Explore {cats?.length || 45} job categories with thousands of openings</p>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search categories..." className="pl-10" value={search}
            onChange={(e) => setSearch(e.target.value)} data-testid="input-search-categories" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((cat) => {
            const IconComp = iconMap[cat.icon || "Briefcase"] || Briefcase;
            return (
              <Link key={cat.id} href={`/jobs?category=${encodeURIComponent(cat.name)}`}>
                <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer group" data-testid={`card-category-${cat.slug}`}>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-[#1a56db] group-hover:bg-[#1a56db] group-hover:text-white transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm group-hover:text-[#1a56db] transition-colors">{cat.name}</h3>
                      <Badge variant="secondary" className="mt-1 text-xs">{cat.jobCount || 0} Jobs</Badge>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-[#1a56db] mt-1" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && !isLoading && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg">No categories found matching "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
