import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Users, Target, Award, Heart, MapPin, Phone, Mail, Globe } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/"><span className="text-xl font-bold text-[#1a56db] cursor-pointer" data-testid="link-home">THE CRETITUDE</span></Link>
          <div className="flex gap-2">
            <Link href="/jobs"><Button variant="outline" size="sm">Browse Jobs</Button></Link>
            <Link href="/login"><Button size="sm" className="bg-[#1a56db]">Login</Button></Link>
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-4" data-testid="text-page-title">About The Cretitude</h1>
        <p className="text-lg text-muted-foreground mb-8">India's leading AI-powered job portal connecting local talent with verified employers across 30+ cities.</p>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {[
            { icon: Target, title: "Our Mission", desc: "To make job searching accessible, transparent, and efficient for every Indian. We connect job seekers directly with HR through verified phone numbers." },
            { icon: Users, title: "Who We Serve", desc: "From delivery executives to digital marketers, we serve blue-collar, grey-collar, and entry-level white-collar job seekers across India." },
            { icon: Award, title: "Why Choose Us", desc: "Verified employers, direct HR calling, AI-powered job matching, and locality-level search precision that no other platform offers." },
            { icon: Heart, title: "Our Values", desc: "Transparency, accessibility, and trust. Every job is verified, every employer is KYC-checked, and every candidate matters." },
          ].map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="p-6">
              <Icon className="w-8 h-8 text-[#1a56db] mb-3" />
              <h3 className="text-lg font-semibold mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </Card>
          ))}
        </div>
        <Card className="p-8 bg-[#1a56db] text-white">
          <h2 className="text-2xl font-bold mb-4">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "2 Cr+", label: "Job Seekers" },
              { value: "50K+", label: "Employers" },
              { value: "1L+", label: "Active Jobs" },
              { value: "30+", label: "Cities" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-3xl font-bold">{value}</p>
                <p className="text-sm opacity-80">{label}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
