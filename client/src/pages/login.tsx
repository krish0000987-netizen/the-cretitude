import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Link, useLocation } from "wouter";
import { Phone, ArrowRight, Briefcase, User, Shield } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function Login() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [role, setRole] = useState<"job_seeker" | "employer">("job_seeker");
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const startCountdown = () => {
    setCountdown(30);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) { clearInterval(timer); return 0; }
        return prev - 1;
      });
    }, 1000);
  };

  const sendOtp = async () => {
    if (phone.length !== 10) {
      toast({ title: "Invalid Phone", description: "Please enter a valid 10-digit mobile number", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      await apiRequest("POST", "/api/auth/send-otp", { phone });
      setStep("otp");
      startCountdown();
      toast({ title: "OTP Sent", description: "Check your phone for the OTP. Dev mode: use 123456" });
    } catch {
      toast({ title: "Error", description: "Failed to send OTP", variant: "destructive" });
    }
    setLoading(false);
  };

  const verifyOtp = async () => {
    if (otp.length !== 6) {
      toast({ title: "Invalid OTP", description: "Please enter the 6-digit OTP", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const res = await apiRequest("POST", "/api/auth/login", { phone, otp });
      const data = await res.json();
      toast({ title: "Login Successful", description: `Welcome back, ${data.user.fullName || "User"}!` });
      if (data.user.role === "employer") setLocation("/employer");
      else if (data.user.role === "admin") setLocation("/admin");
      else setLocation("/dashboard");
    } catch {
      toast({ title: "Login Failed", description: "Invalid OTP or user not found. Please register first.", variant: "destructive" });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="text-2xl font-bold text-[#1a56db] cursor-pointer" data-testid="link-home">THE CRETITUDE</h1>
          </Link>
          <p className="text-muted-foreground mt-2">Login to your account</p>
        </div>

        <Card className="p-6">
          <div className="flex gap-2 mb-6">
            <Button
              variant={role === "job_seeker" ? "default" : "outline"}
              className="flex-1"
              onClick={() => setRole("job_seeker")}
              data-testid="button-role-seeker"
            >
              <User className="w-4 h-4 mr-2" /> I'm a Job Seeker
            </Button>
            <Button
              variant={role === "employer" ? "default" : "outline"}
              className="flex-1"
              onClick={() => setRole("employer")}
              data-testid="button-role-employer"
            >
              <Briefcase className="w-4 h-4 mr-2" /> I'm a Recruiter
            </Button>
          </div>

          {step === "phone" ? (
            <div className="space-y-4">
              <div>
                <Label>Mobile Number</Label>
                <div className="flex gap-2 mt-1">
                  <div className="flex items-center px-3 bg-muted rounded-md text-sm font-medium">+91</div>
                  <Input
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    maxLength={10}
                    data-testid="input-phone"
                  />
                </div>
              </div>
              <Button className="w-full bg-[#1a56db] hover:bg-[#1544b8]" onClick={sendOtp} disabled={loading} data-testid="button-send-otp">
                {loading ? "Sending..." : "Send OTP"} <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <Label>Enter OTP sent to +91 {phone}</Label>
                <div className="flex gap-2 mt-2 justify-center">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <Input
                      key={i}
                      type="text"
                      maxLength={1}
                      className="w-12 h-12 text-center text-lg font-bold"
                      value={otp[i] || ""}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        const newOtp = otp.split("");
                        newOtp[i] = val;
                        setOtp(newOtp.join(""));
                        if (val && e.target.nextElementSibling) {
                          (e.target.nextElementSibling as HTMLInputElement)?.focus();
                        }
                      }}
                      data-testid={`input-otp-${i}`}
                    />
                  ))}
                </div>
              </div>
              <Button className="w-full bg-[#1a56db] hover:bg-[#1544b8]" onClick={verifyOtp} disabled={loading} data-testid="button-verify-otp">
                {loading ? "Verifying..." : "Verify OTP & Login"}
              </Button>
              <div className="text-center">
                {countdown > 0 ? (
                  <p className="text-sm text-muted-foreground">Resend OTP in {countdown}s</p>
                ) : (
                  <Button variant="link" onClick={sendOtp} data-testid="button-resend-otp">Resend OTP</Button>
                )}
              </div>
              <Button variant="ghost" className="w-full" onClick={() => setStep("phone")} data-testid="button-change-number">
                Change Number
              </Button>
            </div>
          )}

          <div className="mt-6 text-center text-sm">
            <p className="text-muted-foreground">
              Don't have an account?{" "}
              <Link href={role === "employer" ? "/register/recruiter" : "/register/seeker"}>
                <span className="text-[#1a56db] font-medium cursor-pointer" data-testid="link-register">Register Now</span>
              </Link>
            </p>
          </div>

          <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <p className="text-xs text-yellow-700 dark:text-yellow-300 flex items-center gap-1">
              <Shield className="w-3 h-3" /> Dev mode: Use OTP <strong>123456</strong> for any number
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
