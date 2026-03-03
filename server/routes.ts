import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertJobSchema, insertTeamMemberSchema, insertJobSeekerProfileSchema } from "@shared/schema";
import { z } from "zod";
import crypto from "crypto";
import bcrypt from "bcryptjs";

const applySchema = z.object({
  userId: z.string().default("anonymous"),
  resumeUrl: z.string().optional(),
  coverLetter: z.string().optional(),
});

const updateStatusSchema = z.object({
  status: z.enum(["new", "to_review", "shortlisted", "interview", "hired", "rejected", "withdrawn"]),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/jobs", async (req, res) => {
    const allJobs = await storage.getJobs();
    const { q, city, category, jobType, experience, salary_min, salary_max, qualification, status } = req.query;
    let filtered = allJobs;
    if (q) filtered = filtered.filter(j => j.title.toLowerCase().includes(String(q).toLowerCase()) || (j.companyName || "").toLowerCase().includes(String(q).toLowerCase()));
    if (city) filtered = filtered.filter(j => j.city === city || (j.locations || []).includes(String(city)));
    if (category) filtered = filtered.filter(j => j.category === category);
    if (jobType) filtered = filtered.filter(j => j.jobType === jobType);
    if (status) filtered = filtered.filter(j => j.status === status);
    if (salary_min) filtered = filtered.filter(j => (j.salaryMax || 0) >= Number(salary_min));
    if (salary_max) filtered = filtered.filter(j => (j.salaryMin || 0) <= Number(salary_max));
    res.json(filtered);
  });

  app.get("/api/jobs/featured", async (_req, res) => {
    const jobs = await storage.getFeaturedJobs();
    res.json(jobs);
  });

  app.get("/api/jobs/:id", async (req, res) => {
    const job = await storage.getJob(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  });

  app.post("/api/jobs", async (req, res) => {
    try {
      const employers = await storage.getEmployers();
      const defaultEmployer = employers[0];
      if (!defaultEmployer) {
        return res.status(400).json({ message: "No employer found" });
      }
      const data = {
        ...req.body,
        employerId: defaultEmployer.id,
        companyName: req.body.companyName || defaultEmployer.companyName,
      };
      const parsed = insertJobSchema.parse(data);
      const job = await storage.createJob(parsed);
      res.status(201).json(job);
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors.map(e => e.message).join(", ") });
      }
      res.status(400).json({ message: err.message });
    }
  });

  app.patch("/api/jobs/:id", async (req, res) => {
    const job = await storage.updateJob(req.params.id, req.body);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  });

  app.post("/api/jobs/:id/apply", async (req, res) => {
    try {
      const parsed = applySchema.parse(req.body);
      const application = await storage.createApplication({
        jobId: req.params.id,
        userId: parsed.userId,
        resumeUrl: parsed.resumeUrl || "",
        coverLetter: parsed.coverLetter || "",
        status: "new",
      });
      res.status(201).json(application);
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors.map(e => e.message).join(", ") });
      }
      res.status(400).json({ message: err.message });
    }
  });

  app.get("/api/applications", async (_req, res) => {
    const apps = await storage.getApplications();
    res.json(apps);
  });

  app.get("/api/applications/user/:userId", async (req, res) => {
    const apps = await storage.getApplicationsByUser(req.params.userId);
    res.json(apps);
  });

  app.patch("/api/applications/:id", async (req, res) => {
    try {
      const parsed = updateStatusSchema.parse(req.body);
      const application = await storage.updateApplicationStatus(req.params.id, parsed.status);
      if (!application) return res.status(404).json({ message: "Application not found" });
      res.json(application);
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors.map(e => e.message).join(", ") });
      }
      res.status(400).json({ message: err.message });
    }
  });

  app.get("/api/team", async (_req, res) => {
    const members = await storage.getTeamMembers();
    res.json(members);
  });

  app.post("/api/team", async (req, res) => {
    try {
      const employers = await storage.getEmployers();
      const defaultEmployer = employers[0];
      if (!defaultEmployer) {
        return res.status(400).json({ message: "No employer found" });
      }
      const data = { ...req.body, employerId: defaultEmployer.id };
      const parsed = insertTeamMemberSchema.parse(data);
      const member = await storage.createTeamMember(parsed);
      res.status(201).json(member);
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors.map(e => e.message).join(", ") });
      }
      res.status(400).json({ message: err.message });
    }
  });

  app.get("/api/employers", async (_req, res) => {
    const employers = await storage.getEmployers();
    res.json(employers);
  });

  app.get("/api/categories", async (_req, res) => {
    const cats = await storage.getCategories();
    res.json(cats);
  });

  app.get("/api/cities", async (_req, res) => {
    const allCities = await storage.getCities();
    res.json(allCities);
  });

  app.get("/api/cities/:id/localities", async (req, res) => {
    const locs = await storage.getLocalitiesByCity(req.params.id);
    res.json(locs);
  });

  app.get("/api/auth/me", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    const user = await storage.getUser(req.session.userId);
    if (!user) {
      req.session.destroy(() => {});
      return res.status(401).json({ message: "User not found" });
    }
    const result: any = { ...user, password: undefined };
    if (user.role === "employer") {
      const allEmployers = await storage.getEmployers();
      const employer = allEmployers.find(e => e.userId === user.id);
      if (employer) result.employer = employer;
    }
    if (user.role === "job_seeker") {
      const profile = await storage.getJobSeekerProfile(user.id);
      if (profile) result.profile = profile;
    }
    res.json({ user: result });
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) return res.status(500).json({ message: "Logout failed" });
      res.clearCookie("connect.sid");
      res.json({ success: true });
    });
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { phone, otp, email, password } = req.body;

      if (email && password) {
        const user = await storage.getUserByUsername(email);
        if (!user) {
          return res.status(404).json({ message: "User not found. Please register first." });
        }
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword && user.password !== password && user.password !== "otp_login") {
          return res.status(401).json({ message: "Invalid email or password" });
        }
        await storage.updateUser(user.id, { lastLoginAt: new Date() });
        req.session.userId = user.id;
        req.session.userRole = user.role;
        const result: any = { ...user, password: undefined };
        if (user.role === "employer") {
          const allEmployers = await storage.getEmployers();
          const employer = allEmployers.find(e => e.userId === user.id);
          if (employer) result.employer = employer;
        }
        return res.json({ user: result });
      }

      if (otp !== "123456") {
        return res.status(401).json({ message: "Invalid OTP" });
      }
      let user = await storage.getUserByPhone(phone);
      if (!user) {
        return res.status(404).json({ message: "User not found. Please register first." });
      }
      await storage.updateUser(user.id, { lastLoginAt: new Date(), isOtpVerified: true });
      req.session.userId = user.id;
      req.session.userRole = user.role;
      const result: any = { ...user, password: undefined };
      if (user.role === "employer") {
        const allEmployers = await storage.getEmployers();
        const employer = allEmployers.find(e => e.userId === user.id);
        if (employer) result.employer = employer;
      }
      if (user.role === "job_seeker") {
        const profile = await storage.getJobSeekerProfile(user.id);
        if (profile) result.profile = profile;
      }
      res.json({ user: result });
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  });

  app.post("/api/auth/register/seeker", async (req, res) => {
    try {
      const { phone, name, email, ...profileData } = req.body;
      const existing = await storage.getUserByPhone(phone);
      if (existing) {
        return res.status(400).json({ message: "Phone number already registered" });
      }
      const user = await storage.createUser({
        username: phone,
        password: "otp_login",
        phone,
        fullName: name,
        email: email || undefined,
        role: "job_seeker",
        isOtpVerified: true,
        isActive: true,
      });
      const profile = await storage.createJobSeekerProfile({
        userId: user.id,
        ...profileData,
      });
      req.session.userId = user.id;
      req.session.userRole = "job_seeker";
      res.status(201).json({ user: { ...user, password: undefined }, profile });
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  });

  app.post("/api/auth/register/recruiter", async (req, res) => {
    try {
      const { phone, name, email, password, companyName, ...employerData } = req.body;
      const existing = await storage.getUserByPhone(phone);
      if (existing) {
        return res.status(400).json({ message: "Phone number already registered" });
      }
      const hashedPassword = password ? await bcrypt.hash(password, 10) : "otp_login";
      const user = await storage.createUser({
        username: email || phone,
        password: hashedPassword,
        phone,
        fullName: name,
        email,
        role: "employer",
        isOtpVerified: true,
        isActive: true,
      });
      const employer = await storage.createEmployer({
        userId: user.id,
        companyName,
        contactPersonName: name,
        ...employerData,
      });
      req.session.userId = user.id;
      req.session.userRole = "employer";
      res.status(201).json({ user: { ...user, password: undefined }, employer });
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  });

  app.post("/api/auth/send-otp", async (req, res) => {
    const { phone } = req.body;
    console.log(`[DEV MODE] OTP for ${phone}: 123456`);
    res.json({ success: true, message: "OTP sent successfully" });
  });

  app.get("/api/stats", async (_req, res) => {
    const jobs = await storage.getJobs();
    const apps = await storage.getApplications();
    const team = await storage.getTeamMembers();
    const cats = await storage.getCategories();
    const allCities = await storage.getCities();
    res.json({
      totalJobs: jobs.length,
      activeJobs: jobs.filter(j => j.status === "active").length,
      totalApplications: apps.length,
      totalTeamMembers: team.length,
      totalCategories: cats.length,
      totalCities: allCities.length,
    });
  });

  const createOrderSchema = z.object({
    amount: z.number().min(1),
    planName: z.string(),
  });

  app.post("/api/razorpay/create-order", async (req, res) => {
    try {
      const keyId = process.env.RAZORPAY_KEY_ID;
      const keySecret = process.env.RAZORPAY_KEY_SECRET;
      if (!keyId || !keySecret) {
        return res.status(500).json({ success: false, message: "Razorpay is not configured." });
      }
      const { amount, planName } = createOrderSchema.parse(req.body);
      const Razorpay = (await import("razorpay")).default;
      const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
      const order = await razorpay.orders.create({
        amount: amount * 100,
        currency: "INR",
        receipt: `receipt_${planName.toLowerCase()}_${Date.now()}`,
      });
      res.json({ success: true, order_id: order.id, currency: order.currency, amount: order.amount, key_id: keyId });
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ success: false, message: err.errors.map(e => e.message).join(", ") });
      }
      console.error("Razorpay create order error:", err);
      res.status(500).json({ success: false, message: "Unable to create order" });
    }
  });

  const verifyPaymentSchema = z.object({
    razorpay_order_id: z.string(),
    razorpay_payment_id: z.string(),
    razorpay_signature: z.string(),
    planName: z.string(),
  });

  app.post("/api/razorpay/verify-payment", async (req, res) => {
    try {
      const keySecret = process.env.RAZORPAY_KEY_SECRET;
      if (!keySecret) {
        return res.status(500).json({ success: false, message: "Razorpay is not configured." });
      }
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planName } = verifyPaymentSchema.parse(req.body);
      const sign = razorpay_order_id + "|" + razorpay_payment_id;
      const expectedSignature = crypto.createHmac("sha256", keySecret).update(sign).digest("hex");
      if (razorpay_signature === expectedSignature) {
        console.log(`Payment verified for ${planName} plan. Payment ID: ${razorpay_payment_id}`);
        res.json({ success: true, message: "Payment verified successfully", paymentId: razorpay_payment_id });
      } else {
        res.status(400).json({ success: false, message: "Invalid payment signature" });
      }
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ success: false, message: err.errors.map(e => e.message).join(", ") });
      }
      console.error("Razorpay verify error:", err);
      res.status(500).json({ success: false, message: "Payment verification failed" });
    }
  });

  return httpServer;
}
