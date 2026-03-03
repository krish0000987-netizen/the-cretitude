import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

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
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8" data-testid="text-page-title">Contact Us</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <Card className="p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
              <div className="space-y-4">
                {[
                  { icon: MapPin, label: "Address", value: "123 Business Tower, Connaught Place, New Delhi - 110001" },
                  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                  { icon: Mail, label: "Email", value: "support@thecretitude.com" },
                  { icon: Clock, label: "Hours", value: "Mon-Fri 10:00 AM - 6:30 PM" },
                  { icon: MessageCircle, label: "WhatsApp", value: "+91 98765 43210" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <Icon className="w-5 h-5 text-[#1a56db] mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">{label}</p>
                      <p className="text-sm text-muted-foreground">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Full Name</Label>
                <Input placeholder="Your name" value={form.name} onChange={(e) => setForm(p => ({...p, name: e.target.value}))} required data-testid="input-name" />
              </div>
              <div>
                <Label>Email</Label>
                <Input type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm(p => ({...p, email: e.target.value}))} required data-testid="input-email" />
              </div>
              <div>
                <Label>Phone</Label>
                <Input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm(p => ({...p, phone: e.target.value}))} data-testid="input-phone" />
              </div>
              <div>
                <Label>Subject</Label>
                <Input placeholder="How can we help?" value={form.subject} onChange={(e) => setForm(p => ({...p, subject: e.target.value}))} required data-testid="input-subject" />
              </div>
              <div>
                <Label>Message</Label>
                <Textarea placeholder="Your message..." value={form.message} onChange={(e) => setForm(p => ({...p, message: e.target.value}))} required data-testid="input-message" />
              </div>
              <Button type="submit" className="w-full bg-[#1a56db]" data-testid="button-send-message">Send Message</Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
