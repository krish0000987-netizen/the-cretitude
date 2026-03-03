import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import {
  ArrowLeft, ArrowRight, Phone, User, MapPin, GraduationCap, Briefcase,
  Upload, Check, X, Camera,
} from "lucide-react";
import { QUALIFICATIONS, LANGUAGES_LIST, DOCUMENTS_LIST } from "../../../server/seed-data";
import type { Category, City } from "@shared/schema";

const steps = ["Account Setup", "Personal Details", "Location", "Education & Experience", "Preferences & Documents"];

export default function RegisterSeeker() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const { data: allCategories } = useQuery<Category[]>({ queryKey: ["/api/categories"] });
  const { data: allCities } = useQuery<City[]>({ queryKey: ["/api/cities"] });

  const [form, setForm] = useState({
    phone: "", otp: "", name: "", email: "",
    gender: "", dateOfBirth: "", maritalStatus: "",
    selectedLanguages: [] as string[],
    currentCity: "", currentLocality: "", currentAddress: "", pincode: "",
    relocate: "No", preferredCity: "", preferredLocalities: [] as string[],
    qualification: "", passingYear: "", collegeName: "", fieldOfStudy: "",
    experienceType: "Fresher", totalExpYears: "0", totalExpMonths: "0",
    lastCompanyName: "", lastDesignation: "", currentSalary: "",
    expectedSalaryMin: "", expectedSalaryMax: "",
    skills: [] as string[], skillInput: "",
    preferredCategories: [] as string[],
    preferredJobTypes: [] as string[],
    preferredShift: "Any",
    noticePeriod: "Immediately Available",
    documentsAvailable: [] as string[],
    jobAlertEnabled: true, whatsappAlertEnabled: false,
    smsAlertEnabled: false, emailAlertEnabled: true,
    termsAccepted: false, privacyAccepted: false,
  });

  const updateForm = (key: string, value: any) => setForm(prev => ({ ...prev, [key]: value }));

  const progress = ((currentStep + 1) / steps.length) * 100;

  const sendOtp = async () => {
    if (form.phone.length !== 10) {
      toast({ title: "Invalid Phone", description: "Enter a valid 10-digit number", variant: "destructive" });
      return;
    }
    try {
      await apiRequest("POST", "/api/auth/send-otp", { phone: form.phone });
      setOtpSent(true);
      setCountdown(30);
      const timer = setInterval(() => {
        setCountdown(prev => { if (prev <= 1) { clearInterval(timer); return 0; } return prev - 1; });
      }, 1000);
      toast({ title: "OTP Sent", description: "Dev mode: use 123456" });
    } catch {
      toast({ title: "Error", variant: "destructive" });
    }
  };

  const verifyOtp = () => {
    if (form.otp === "123456") {
      setOtpVerified(true);
      toast({ title: "OTP Verified!" });
    } else {
      toast({ title: "Invalid OTP", variant: "destructive" });
    }
  };

  const addSkill = () => {
    if (form.skillInput.trim() && form.skills.length < 15) {
      updateForm("skills", [...form.skills, form.skillInput.trim()]);
      updateForm("skillInput", "");
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return otpVerified && form.name.trim().length > 0;
      case 1: return form.gender !== "";
      case 2: return form.currentCity !== "";
      case 3: return form.qualification !== "";
      case 4: return form.termsAccepted && form.privacyAccepted;
      default: return true;
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await apiRequest("POST", "/api/auth/register/seeker", {
        phone: form.phone, name: form.name, email: form.email || undefined,
        gender: form.gender, maritalStatus: form.maritalStatus || undefined,
        currentCity: form.currentCity, currentLocality: form.currentLocality,
        currentAddress: form.currentAddress || undefined, pincode: form.pincode || undefined,
        preferredCity: form.preferredCity || form.currentCity,
        preferredLocalities: form.preferredLocalities,
        education: form.qualification, passingYear: form.passingYear ? parseInt(form.passingYear) : undefined,
        collegeName: form.collegeName || undefined, fieldOfStudy: form.fieldOfStudy || undefined,
        experienceType: form.experienceType,
        experienceYears: parseInt(form.totalExpYears) || 0,
        experienceMonths: parseInt(form.totalExpMonths) || 0,
        lastCompanyName: form.lastCompanyName || undefined,
        lastDesignation: form.lastDesignation || undefined,
        currentSalary: form.currentSalary ? parseInt(form.currentSalary) : undefined,
        expectedSalaryMin: form.expectedSalaryMin ? parseInt(form.expectedSalaryMin) : undefined,
        expectedSalaryMax: form.expectedSalaryMax ? parseInt(form.expectedSalaryMax) : undefined,
        skills: form.skills, languages: form.selectedLanguages,
        preferredCategories: form.preferredCategories,
        preferredJobTypes: form.preferredJobTypes,
        preferredShift: form.preferredShift,
        noticePeriod: form.noticePeriod,
        documentsAvailable: form.documentsAvailable,
        jobAlertEnabled: form.jobAlertEnabled,
        whatsappAlertEnabled: form.whatsappAlertEnabled,
        emailAlertEnabled: form.emailAlertEnabled,
        isAvailable: true,
      });
      toast({ title: "Registration Complete!", description: "Your profile has been created successfully." });
      setLocation("/jobs");
    } catch (err: any) {
      toast({ title: "Registration Failed", description: "Please try again.", variant: "destructive" });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 border-b sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/">
            <span className="text-xl font-bold text-[#1a56db] cursor-pointer" data-testid="link-home">THE CRETITUDE</span>
          </Link>
          <Link href="/login">
            <span className="text-sm text-[#1a56db] cursor-pointer" data-testid="link-login">Already have an account? Login</span>
          </Link>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i <= currentStep ? "bg-[#1a56db] text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-500"}`}>
                  {i < currentStep ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                {i < steps.length - 1 && <div className={`h-0.5 w-8 md:w-16 ${i < currentStep ? "bg-[#1a56db]" : "bg-gray-200 dark:bg-gray-700"}`} />}
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted-foreground mt-1">{steps[currentStep]} — Step {currentStep + 1} of {steps.length}</p>
        </div>

        <Card className="p-6">
          {currentStep === 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold" data-testid="text-step-title">Account Setup</h2>
              <div>
                <Label>Mobile Number *</Label>
                <div className="flex gap-2 mt-1">
                  <div className="flex items-center px-3 bg-muted rounded-md text-sm font-medium">+91</div>
                  <Input type="tel" placeholder="10-digit mobile number" value={form.phone}
                    onChange={(e) => updateForm("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                    disabled={otpVerified} data-testid="input-phone" />
                  {!otpSent && <Button onClick={sendOtp} className="bg-[#1a56db]" data-testid="button-send-otp">Send OTP</Button>}
                </div>
              </div>
              {otpSent && !otpVerified && (
                <div>
                  <Label>Enter OTP</Label>
                  <div className="flex gap-2 mt-1">
                    <Input type="text" maxLength={6} placeholder="123456" value={form.otp}
                      onChange={(e) => updateForm("otp", e.target.value.replace(/\D/g, "").slice(0, 6))}
                      data-testid="input-otp" />
                    <Button onClick={verifyOtp} className="bg-green-600" data-testid="button-verify-otp">Verify</Button>
                  </div>
                  {countdown > 0 ? (
                    <p className="text-xs text-muted-foreground mt-1">Resend in {countdown}s</p>
                  ) : (
                    <Button variant="link" size="sm" onClick={sendOtp} data-testid="button-resend-otp">Resend OTP</Button>
                  )}
                </div>
              )}
              {otpVerified && <Badge className="bg-green-100 text-green-700"><Check className="w-3 h-3 mr-1" /> Phone Verified</Badge>}
              <div>
                <Label>Full Name *</Label>
                <Input placeholder="Enter your full name" value={form.name}
                  onChange={(e) => updateForm("name", e.target.value)} data-testid="input-name" />
              </div>
              <div>
                <Label>Email Address (Optional)</Label>
                <Input type="email" placeholder="your@email.com" value={form.email}
                  onChange={(e) => updateForm("email", e.target.value)} data-testid="input-email" />
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold" data-testid="text-step-title">Personal Details</h2>
              <div>
                <Label>Gender *</Label>
                <div className="flex gap-3 mt-2">
                  {["Male", "Female", "Other", "Prefer not to say"].map((g) => (
                    <Button key={g} variant={form.gender === g ? "default" : "outline"} size="sm"
                      onClick={() => updateForm("gender", g)} data-testid={`button-gender-${g.toLowerCase().replace(/ /g, "-")}`}>
                      {g}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <Label>Date of Birth</Label>
                <Input type="date" value={form.dateOfBirth} onChange={(e) => updateForm("dateOfBirth", e.target.value)} data-testid="input-dob" />
              </div>
              <div>
                <Label>Marital Status</Label>
                <Select value={form.maritalStatus} onValueChange={(v) => updateForm("maritalStatus", v)}>
                  <SelectTrigger data-testid="select-marital"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {["Single", "Married", "Divorced", "Widowed"].map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Languages You Speak</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {LANGUAGES_LIST.map((lang) => (
                    <label key={lang} className="flex items-center gap-1.5 text-sm">
                      <Checkbox checked={form.selectedLanguages.includes(lang)}
                        onCheckedChange={(c) => {
                          if (c) updateForm("selectedLanguages", [...form.selectedLanguages, lang]);
                          else updateForm("selectedLanguages", form.selectedLanguages.filter(l => l !== lang));
                        }} data-testid={`checkbox-lang-${lang.toLowerCase()}`} />
                      {lang}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold" data-testid="text-step-title">Location</h2>
              <div>
                <Label>Current City *</Label>
                <Select value={form.currentCity} onValueChange={(v) => updateForm("currentCity", v)}>
                  <SelectTrigger data-testid="select-current-city"><SelectValue placeholder="Select your city" /></SelectTrigger>
                  <SelectContent>
                    {(allCities || []).map((c) => (
                      <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Current Locality</Label>
                <Input placeholder="Enter your locality" value={form.currentLocality}
                  onChange={(e) => updateForm("currentLocality", e.target.value)} data-testid="input-locality" />
              </div>
              <div>
                <Label>Full Address</Label>
                <Textarea placeholder="Enter your full address" value={form.currentAddress}
                  onChange={(e) => updateForm("currentAddress", e.target.value)} data-testid="input-address" />
              </div>
              <div>
                <Label>Pincode</Label>
                <Input type="text" maxLength={6} placeholder="110001" value={form.pincode}
                  onChange={(e) => updateForm("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))} data-testid="input-pincode" />
              </div>
              <div>
                <Label>Preferred Job City</Label>
                <Select value={form.preferredCity} onValueChange={(v) => updateForm("preferredCity", v)}>
                  <SelectTrigger data-testid="select-preferred-city"><SelectValue placeholder="Select preferred city" /></SelectTrigger>
                  <SelectContent>
                    {(allCities || []).map((c) => (
                      <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold" data-testid="text-step-title">Education & Experience</h2>
              <div>
                <Label>Highest Qualification *</Label>
                <Select value={form.qualification} onValueChange={(v) => updateForm("qualification", v)}>
                  <SelectTrigger data-testid="select-qualification"><SelectValue placeholder="Select qualification" /></SelectTrigger>
                  <SelectContent>
                    {QUALIFICATIONS.map((q) => (
                      <SelectItem key={q} value={q}>{q}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Passing Year</Label>
                  <Select value={form.passingYear} onValueChange={(v) => updateForm("passingYear", v)}>
                    <SelectTrigger data-testid="select-passing-year"><SelectValue placeholder="Year" /></SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 42 }, (_, i) => 2026 - i).map((y) => (
                        <SelectItem key={y} value={String(y)}>{y}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>College / University</Label>
                  <Input placeholder="College name" value={form.collegeName}
                    onChange={(e) => updateForm("collegeName", e.target.value)} data-testid="input-college" />
                </div>
              </div>
              <div>
                <Label>Experience *</Label>
                <div className="flex gap-3 mt-2">
                  {["Fresher", "Experienced"].map((t) => (
                    <Button key={t} variant={form.experienceType === t ? "default" : "outline"} size="sm"
                      onClick={() => updateForm("experienceType", t)} data-testid={`button-exp-${t.toLowerCase()}`}>
                      {t}
                    </Button>
                  ))}
                </div>
              </div>
              {form.experienceType === "Experienced" && (
                <div className="space-y-4 pl-4 border-l-2 border-[#1a56db]">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Years</Label>
                      <Select value={form.totalExpYears} onValueChange={(v) => updateForm("totalExpYears", v)}>
                        <SelectTrigger data-testid="select-exp-years"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 31 }, (_, i) => i).map((y) => (
                            <SelectItem key={y} value={String(y)}>{y} yr{y !== 1 ? "s" : ""}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Months</Label>
                      <Select value={form.totalExpMonths} onValueChange={(v) => updateForm("totalExpMonths", v)}>
                        <SelectTrigger data-testid="select-exp-months"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 12 }, (_, i) => i).map((m) => (
                            <SelectItem key={m} value={String(m)}>{m} mo</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label>Last Company</Label>
                    <Input placeholder="Company name" value={form.lastCompanyName}
                      onChange={(e) => updateForm("lastCompanyName", e.target.value)} data-testid="input-last-company" />
                  </div>
                  <div>
                    <Label>Last Designation</Label>
                    <Input placeholder="Job title" value={form.lastDesignation}
                      onChange={(e) => updateForm("lastDesignation", e.target.value)} data-testid="input-last-designation" />
                  </div>
                  <div>
                    <Label>Current Monthly Salary (₹)</Label>
                    <Input type="number" placeholder="18000" value={form.currentSalary}
                      onChange={(e) => updateForm("currentSalary", e.target.value)} data-testid="input-current-salary" />
                  </div>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Expected Min Salary (₹)</Label>
                  <Input type="number" placeholder="15000" value={form.expectedSalaryMin}
                    onChange={(e) => updateForm("expectedSalaryMin", e.target.value)} data-testid="input-salary-min" />
                </div>
                <div>
                  <Label>Expected Max Salary (₹)</Label>
                  <Input type="number" placeholder="30000" value={form.expectedSalaryMax}
                    onChange={(e) => updateForm("expectedSalaryMax", e.target.value)} data-testid="input-salary-max" />
                </div>
              </div>
              <div>
                <Label>Key Skills (up to 15)</Label>
                <div className="flex gap-2 mt-1">
                  <Input placeholder="Add a skill" value={form.skillInput}
                    onChange={(e) => updateForm("skillInput", e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } }}
                    data-testid="input-skill" />
                  <Button onClick={addSkill} size="sm" variant="outline" data-testid="button-add-skill">Add</Button>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {form.skills.map((s, i) => (
                    <Badge key={i} variant="secondary" className="gap-1">
                      {s} <X className="w-3 h-3 cursor-pointer" onClick={() => updateForm("skills", form.skills.filter((_, j) => j !== i))} />
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold" data-testid="text-step-title">Job Preferences & Documents</h2>
              <div>
                <Label>Preferred Job Categories</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2 max-h-48 overflow-y-auto">
                  {(allCategories || []).map((cat) => (
                    <label key={cat.id} className="flex items-center gap-1.5 text-xs">
                      <Checkbox checked={form.preferredCategories.includes(cat.name)}
                        onCheckedChange={(c) => {
                          if (c) updateForm("preferredCategories", [...form.preferredCategories, cat.name]);
                          else updateForm("preferredCategories", form.preferredCategories.filter(x => x !== cat.name));
                        }} />
                      {cat.name}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <Label>Preferred Job Type</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {["Full Time", "Part Time", "Work From Home", "Contract", "Freelance", "Internship"].map((t) => (
                    <label key={t} className="flex items-center gap-1.5 text-sm">
                      <Checkbox checked={form.preferredJobTypes.includes(t)}
                        onCheckedChange={(c) => {
                          if (c) updateForm("preferredJobTypes", [...form.preferredJobTypes, t]);
                          else updateForm("preferredJobTypes", form.preferredJobTypes.filter(x => x !== t));
                        }} />
                      {t}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <Label>Preferred Shift</Label>
                <div className="flex gap-3 mt-2">
                  {["Day Shift", "Night Shift", "Rotational", "Any"].map((s) => (
                    <Button key={s} variant={form.preferredShift === s ? "default" : "outline"} size="sm"
                      onClick={() => updateForm("preferredShift", s)}>{s}</Button>
                  ))}
                </div>
              </div>
              <div>
                <Label>Notice Period</Label>
                <Select value={form.noticePeriod} onValueChange={(v) => updateForm("noticePeriod", v)}>
                  <SelectTrigger data-testid="select-notice"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Immediately Available", "7 Days", "15 Days", "1 Month", "2 Months", "3 Months"].map((n) => (
                      <SelectItem key={n} value={n}>{n}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Documents I Have</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {DOCUMENTS_LIST.map((doc) => (
                    <label key={doc} className="flex items-center gap-1.5 text-sm">
                      <Checkbox checked={form.documentsAvailable.includes(doc)}
                        onCheckedChange={(c) => {
                          if (c) updateForm("documentsAvailable", [...form.documentsAvailable, doc]);
                          else updateForm("documentsAvailable", form.documentsAvailable.filter(x => x !== doc));
                        }} />
                      {doc}
                    </label>
                  ))}
                </div>
              </div>
              <div className="space-y-2 p-4 bg-muted rounded-lg">
                <Label className="font-semibold">Job Alert Preferences</Label>
                <label className="flex items-center gap-2 text-sm">
                  <Checkbox checked={form.jobAlertEnabled} onCheckedChange={(c) => updateForm("jobAlertEnabled", !!c)} />
                  Enable Job Alerts
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <Checkbox checked={form.whatsappAlertEnabled} onCheckedChange={(c) => updateForm("whatsappAlertEnabled", !!c)} />
                  Get alerts on WhatsApp
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <Checkbox checked={form.emailAlertEnabled} onCheckedChange={(c) => updateForm("emailAlertEnabled", !!c)} />
                  Get alerts via Email
                </label>
              </div>
              <div className="space-y-2 border-t pt-4">
                <label className="flex items-center gap-2 text-sm">
                  <Checkbox checked={form.termsAccepted} onCheckedChange={(c) => updateForm("termsAccepted", !!c)} data-testid="checkbox-terms" />
                  I agree to the <Link href="/terms"><span className="text-[#1a56db] underline">Terms & Conditions</span></Link>
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <Checkbox checked={form.privacyAccepted} onCheckedChange={(c) => updateForm("privacyAccepted", !!c)} data-testid="checkbox-privacy" />
                  I agree to the <Link href="/privacy"><span className="text-[#1a56db] underline">Privacy Policy</span></Link>
                </label>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-6">
            <Button variant="outline" onClick={() => setCurrentStep(prev => prev - 1)} disabled={currentStep === 0} data-testid="button-prev-step">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
            {currentStep < steps.length - 1 ? (
              <Button className="bg-[#1a56db]" onClick={() => setCurrentStep(prev => prev + 1)} disabled={!canProceed()} data-testid="button-next-step">
                Next <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button className="bg-green-600 hover:bg-green-700" onClick={handleSubmit} disabled={!canProceed() || loading} data-testid="button-complete-registration">
                {loading ? "Registering..." : "Complete Registration →"}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
