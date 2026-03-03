import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Terms() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/"><span className="text-xl font-bold text-[#1a56db] cursor-pointer" data-testid="link-home">THE CRETITUDE</span></Link>
          <Link href="/jobs"><Button variant="outline" size="sm">Browse Jobs</Button></Link>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-12 prose dark:prose-invert">
        <h1 data-testid="text-page-title">Terms & Conditions</h1>
        <p className="text-muted-foreground">Last updated: March 1, 2026</p>
        <h2>1. Acceptance of Terms</h2>
        <p>By using The Cretitude platform, you agree to be bound by these terms. If you do not agree, please do not use our services.</p>
        <h2>2. User Accounts</h2>
        <p>You must provide accurate information during registration. You are responsible for maintaining the confidentiality of your account. One account per mobile number is allowed.</p>
        <h2>3. Job Seekers</h2>
        <p>Job seekers can browse and apply to jobs for free. Profile information shared with employers is governed by our privacy policy. Misrepresentation of qualifications or experience is prohibited.</p>
        <h2>4. Employers / Recruiters</h2>
        <p>Employers must complete KYC verification to post jobs. Jobs are subject to review and approval. False or misleading job postings will be removed and may result in account suspension.</p>
        <h2>5. Credits & Payments</h2>
        <p>Credits purchased are non-refundable. Subscription plans auto-renew unless cancelled. All payments are processed through Razorpay's secure gateway.</p>
        <h2>6. Calling Hours</h2>
        <p>HR contact numbers are accessible only between 10 AM and 7 PM IST. Users must respect these hours.</p>
        <h2>7. Prohibited Activities</h2>
        <p>Spam, harassment, fake profiles, data scraping, and unauthorized commercial use of the platform are strictly prohibited.</p>
        <h2>8. Limitation of Liability</h2>
        <p>The Cretitude acts as a platform connecting job seekers and employers. We are not responsible for the outcome of any employment relationship.</p>
        <h2>9. Contact</h2>
        <p>For questions about these terms, contact legal@thecretitude.com.</p>
      </div>
    </div>
  );
}
