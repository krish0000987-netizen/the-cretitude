import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, ArrowRight, Check, Building2, Eye, EyeOff } from "lucide-react";
import { INDUSTRIES, COMPANY_TYPES } from "../../../server/seed-data";
import type { City } from "@shared/schema";

const steps = ["Account Verification", "Company Details", "Office Location", "KYC / Documents"];

const DESIGNATIONS = [
  "HR Manager", "Recruiter", "Business Owner", "Director", "CEO", "MD",
  "Admin Staff", "Hiring Manager", "Other"
];

const KYC_DOC_TYPES = [
  "GST Registration Certificate", "Company PAN Card", "Shop & Establishment License",
  "Certificate of Incorporation", "Partnership Deed", "MSME / Udyam Registration Certificate",
  "Trade License"
];

export default function RegisterRecruiter() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const { data: allCities } = useQuery<City[]>({ queryKey: ["/api/cities"] });

  const [form, setForm] = useState({
    phone: "", otp: "", name: "", designation: "", email: "",
    password: "", confirmPassword: "",
    companyName: "", companyType: "", industry: "", companySize: "",
    companyWebsite: "", companyDescription: "",
    companyCity: "", companyLocality: "", companyAddress: "", pincode: "",
    kycDocType: "", kycDocNumber: "", gstNumber: "", panNumber: "",
    consent: false,
  });

  const updateForm = (key: string, value: any) => setForm(prev => ({ ...prev, [key]: value }));
  const progress = ((currentStep + 1) / steps.length) * 100;

  const sendOtp = async () => {
    if (form.phone.length !== 10) {
      toast({ title: "Invalid Phone", variant: "destructive" });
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

  const canProceed = () => {
    switch (currentStep) {
      case 0: return otpVerified && form.name.trim() && form.email.trim() && form.password.length >= 8 && form.password === form.confirmPassword;
      case 1: return form.companyName.trim() && form.companyType && form.industry;
      case 2: return form.companyCity && form.companyAddress.trim();
      case 3: return form.consent;
      default: return true;
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await apiRequest("POST", "/api/auth/register/recruiter", {
        phone: form.phone, name: form.name, email: form.email,
        password: form.password, companyName: form.companyName,
        companyType: form.companyType, industry: form.industry,
        companySize: form.companySize, companyWebsite: form.companyWebsite || undefined,
        companyDescription: form.companyDescription || undefined,
        companyCity: form.companyCity, companyLocality: form.companyLocality || undefined,
        companyAddress: form.companyAddress, pincode: form.pincode || undefined,
        designation: form.designation || undefined,
        kycDocType: form.kycDocType || undefined,
        kycDocNumber: form.kycDocNumber || undefined,
        gstNumber: form.gstNumber || undefined, panNumber: form.panNumber || undefined,
      });
      toast({ title: "Account Created!", description: "Your KYC is under review (24-48 hours). You can start posting jobs." });
      setLocation("/employer");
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
                {i < steps.length - 1 && <div className={`h-0.5 w-12 md:w-24 ${i < currentStep ? "bg-[#1a56db]" : "bg-gray-200 dark:bg-gray-700"}`} />}
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted-foreground mt-1">{steps[currentStep]} — Step {currentStep + 1} of {steps.length}</p>
        </div>

        <Card className="p-6">
          {currentStep === 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold" data-testid="text-step-title">Account Verification</h2>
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
                      onChange={(e) => updateForm("otp", e.target.value.replace(/\D/g, "").slice(0, 6))} data-testid="input-otp" />
                    <Button onClick={verifyOtp} className="bg-green-600" data-testid="button-verify-otp">Verify</Button>
                  </div>
                  {countdown > 0 ? <p className="text-xs text-muted-foreground mt-1">Resend in {countdown}s</p> :
                    <Button variant="link" size="sm" onClick={sendOtp}>Resend OTP</Button>}
                </div>
              )}
              {otpVerified && <Badge className="bg-green-100 text-green-700"><Check className="w-3 h-3 mr-1" /> Phone Verified</Badge>}
              <div>
                <Label>Contact Person Full Name *</Label>
                <Input placeholder="Your full name" value={form.name} onChange={(e) => updateForm("name", e.target.value)} data-testid="input-name" />
              </div>
              <div>
                <Label>Designation / Role</Label>
                <Select value={form.designation} onValueChange={(v) => updateForm("designation", v)}>
                  <SelectTrigger data-testid="select-designation"><SelectValue placeholder="Select role" /></SelectTrigger>
                  <SelectContent>
                    {DESIGNATIONS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Business Email *</Label>
                <Input type="email" placeholder="you@company.com" value={form.email}
                  onChange={(e) => updateForm("email", e.target.value)} data-testid="input-email" />
              </div>
              <div>
                <Label>Create Password * (min 8 chars)</Label>
                <div className="relative">
                  <Input type={showPassword ? "text" : "password"} placeholder="Min 8 characters" value={form.password}
                    onChange={(e) => updateForm("password", e.target.value)} data-testid="input-password" />
                  <Button variant="ghost" size="sm" className="absolute right-1 top-1"
                    onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              <div>
                <Label>Confirm Password *</Label>
                <Input type="password" placeholder="Confirm password" value={form.confirmPassword}
                  onChange={(e) => updateForm("confirmPassword", e.target.value)} data-testid="input-confirm-password" />
                {form.confirmPassword && form.password !== form.confirmPassword && (
                  <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                )}
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold" data-testid="text-step-title">Company Details</h2>
              <div>
                <Label>Company Name *</Label>
                <Input placeholder="Enter company name" value={form.companyName}
                  onChange={(e) => updateForm("companyName", e.target.value)} data-testid="input-company-name" />
              </div>
              <div>
                <Label>Company Type *</Label>
                <Select value={form.companyType} onValueChange={(v) => updateForm("companyType", v)}>
                  <SelectTrigger data-testid="select-company-type"><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    {COMPANY_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Industry / Sector *</Label>
                <Select value={form.industry} onValueChange={(v) => updateForm("industry", v)}>
                  <SelectTrigger data-testid="select-industry"><SelectValue placeholder="Select industry" /></SelectTrigger>
                  <SelectContent>
                    {INDUSTRIES.map((i) => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Company Size</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {["1-10", "11-50", "51-200", "201-500", "500-1000", "1000+"].map((s) => (
                    <Button key={s} variant={form.companySize === s ? "default" : "outline"} size="sm"
                      onClick={() => updateForm("companySize", s)} data-testid={`button-size-${s}`}>
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <Label>Company Website (Optional)</Label>
                <Input type="url" placeholder="https://www.company.com" value={form.companyWebsite}
                  onChange={(e) => updateForm("companyWebsite", e.target.value)} data-testid="input-website" />
              </div>
              <div>
                <Label>Company Description (50-500 chars)</Label>
                <Textarea placeholder="Describe your company..." value={form.companyDescription}
                  onChange={(e) => updateForm("companyDescription", e.target.value)} maxLength={500} data-testid="input-company-desc" />
                <p className="text-xs text-muted-foreground mt-1">{form.companyDescription.length}/500</p>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold" data-testid="text-step-title">Office Location</h2>
              <div>
                <Label>City *</Label>
                <Select value={form.companyCity} onValueChange={(v) => updateForm("companyCity", v)}>
                  <SelectTrigger data-testid="select-city"><SelectValue placeholder="Select city" /></SelectTrigger>
                  <SelectContent>
                    {(allCities || []).map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Locality</Label>
                <Input placeholder="Enter locality" value={form.companyLocality}
                  onChange={(e) => updateForm("companyLocality", e.target.value)} data-testid="input-locality" />
              </div>
              <div>
                <Label>Full Office Address *</Label>
                <Textarea placeholder="Complete office address" value={form.companyAddress}
                  onChange={(e) => updateForm("companyAddress", e.target.value)} data-testid="input-address" />
              </div>
              <div>
                <Label>Pincode *</Label>
                <Input type="text" maxLength={6} placeholder="110001" value={form.pincode}
                  onChange={(e) => updateForm("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))} data-testid="input-pincode" />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold" data-testid="text-step-title">KYC / Document Verification</h2>
              <p className="text-sm text-muted-foreground">Verify your company to get a Verified Badge and post jobs faster</p>
              <div>
                <Label>Select Document Type</Label>
                <Select value={form.kycDocType} onValueChange={(v) => updateForm("kycDocType", v)}>
                  <SelectTrigger data-testid="select-kyc-doc"><SelectValue placeholder="Select document type" /></SelectTrigger>
                  <SelectContent>
                    {KYC_DOC_TYPES.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Document Registration Number</Label>
                <Input placeholder="Enter document number" value={form.kycDocNumber}
                  onChange={(e) => updateForm("kycDocNumber", e.target.value)} data-testid="input-kyc-number" />
              </div>
              <div>
                <Label>GST Number (Optional)</Label>
                <Input placeholder="Enter GST number" value={form.gstNumber}
                  onChange={(e) => updateForm("gstNumber", e.target.value)} data-testid="input-gst" />
              </div>
              <div>
                <Label>PAN Number (Optional)</Label>
                <Input placeholder="Enter PAN number" value={form.panNumber}
                  onChange={(e) => updateForm("panNumber", e.target.value)} data-testid="input-pan" />
              </div>
              <label className="flex items-start gap-2 text-sm mt-4 p-3 border rounded-lg">
                <Checkbox checked={form.consent} onCheckedChange={(c) => updateForm("consent", !!c)} data-testid="checkbox-consent" />
                <span>I certify that the above information is true and accurate. I agree to the Terms of Service and Privacy Policy.</span>
              </label>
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
              <Button className="bg-green-600 hover:bg-green-700" onClick={handleSubmit} disabled={!canProceed() || loading} data-testid="button-submit-verification">
                {loading ? "Submitting..." : "Submit for Verification →"}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
