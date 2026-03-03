import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/"><span className="text-xl font-bold text-[#1a56db] cursor-pointer" data-testid="link-home">THE CRETITUDE</span></Link>
          <Link href="/jobs"><Button variant="outline" size="sm">Browse Jobs</Button></Link>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-12 prose dark:prose-invert">
        <h1 data-testid="text-page-title">Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: March 1, 2026</p>
        <h2>1. Information We Collect</h2>
        <p>We collect information you provide directly, including your name, phone number, email address, resume details, location preferences, and job search history. For employers, we additionally collect company details, KYC documents, and payment information.</p>
        <h2>2. How We Use Your Information</h2>
        <p>Your information is used to: match you with relevant jobs, enable employers to find candidates, process payments, send job alerts via WhatsApp/SMS/email, and improve our platform.</p>
        <h2>3. Information Sharing</h2>
        <p>We share your profile information with employers only when you apply to their jobs. We never sell your personal data to third parties. Phone numbers are masked until mutual interest is established.</p>
        <h2>4. Data Security</h2>
        <p>We implement industry-standard security measures including encryption, secure servers, and regular security audits. KYC documents are stored securely and accessed only by authorized admin personnel.</p>
        <h2>5. Your Rights</h2>
        <p>You can access, update, or delete your personal information at any time through your dashboard. You can opt out of job alerts and notifications in your account settings.</p>
        <h2>6. Cookies</h2>
        <p>We use cookies to enhance your browsing experience, remember your preferences, and analyze platform usage. You can manage cookie preferences in your browser settings.</p>
        <h2>7. Contact Us</h2>
        <p>For privacy-related queries, contact us at privacy@thecretitude.com or call +91 98765 43210.</p>
      </div>
    </div>
  );
}
