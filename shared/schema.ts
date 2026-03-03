import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const userRoleEnum = pgEnum("user_role", ["job_seeker", "employer", "admin"]);
export const jobTypeEnum = pgEnum("job_type", ["full_time", "part_time", "remote", "contract", "internship"]);
export const jobStatusEnum = pgEnum("job_status", ["active", "under_review", "expired", "draft", "paused"]);
export const applicationStatusEnum = pgEnum("application_status", ["new", "to_review", "shortlisted", "interview", "hired", "rejected", "withdrawn"]);
export const teamRoleEnum = pgEnum("team_role", ["hr", "recruiter", "telecaller", "manager", "viewer"]);
export const subscriptionPlanEnum = pgEnum("subscription_plan", ["free", "silver", "gold", "enterprise"]);
export const kycStatusEnum = pgEnum("kyc_status", ["pending", "under_review", "verified", "rejected"]);

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email"),
  phone: text("phone"),
  fullName: text("full_name"),
  role: userRoleEnum("role").default("job_seeker").notNull(),
  avatar: text("avatar"),
  city: text("city"),
  state: text("state"),
  isVerified: boolean("is_verified").default(false),
  isActive: boolean("is_active").default(true),
  language: text("language").default("English"),
  isOtpVerified: boolean("is_otp_verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  lastLoginAt: timestamp("last_login_at"),
});

export const jobSeekerProfiles = pgTable("job_seeker_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  expectedSalary: integer("expected_salary"),
  expectedSalaryMin: integer("expected_salary_min"),
  expectedSalaryMax: integer("expected_salary_max"),
  experienceYears: integer("experience_years").default(0),
  experienceMonths: integer("experience_months").default(0),
  experienceType: text("experience_type").default("Fresher"),
  skills: text("skills").array(),
  languages: text("languages").array(),
  education: text("education"),
  passingYear: integer("passing_year"),
  collegeName: text("college_name"),
  fieldOfStudy: text("field_of_study"),
  resumeUrl: text("resume_url"),
  profilePhotoUrl: text("profile_photo_url"),
  audioIntroUrl: text("audio_intro_url"),
  profileStrength: integer("profile_strength").default(30),
  kycStatus: text("kyc_status").default("pending"),
  gender: text("gender"),
  dateOfBirth: timestamp("date_of_birth"),
  maritalStatus: text("marital_status"),
  currentCity: text("current_city"),
  currentLocality: text("current_locality"),
  currentAddress: text("current_address"),
  pincode: text("pincode"),
  preferredCity: text("preferred_city"),
  preferredLocalities: text("preferred_localities").array(),
  preferredJobTypes: text("preferred_job_types").array(),
  preferredCategories: text("preferred_categories").array(),
  preferredShift: text("preferred_shift"),
  noticePeriod: text("notice_period"),
  lastCompanyName: text("last_company_name"),
  lastDesignation: text("last_designation"),
  currentSalary: integer("current_salary"),
  documentsAvailable: text("documents_available").array(),
  isAvailable: boolean("is_available").default(true),
  jobAlertEnabled: boolean("job_alert_enabled").default(true),
  whatsappAlertEnabled: boolean("whatsapp_alert_enabled").default(false),
  smsAlertEnabled: boolean("sms_alert_enabled").default(false),
  emailAlertEnabled: boolean("email_alert_enabled").default(true),
  aadhaarNumber: text("aadhaar_number"),
  panNumber: text("pan_number"),
  seekerScore: integer("seeker_score").default(0),
  lastActiveAt: timestamp("last_active_at"),
});

export const employers = pgTable("employers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  companyName: text("company_name").notNull(),
  companyLogo: text("company_logo"),
  companyWebsite: text("company_website"),
  companyDescription: text("company_description"),
  industry: text("industry"),
  companySize: text("company_size"),
  companyType: text("company_type"),
  companyCity: text("company_city"),
  companyLocality: text("company_locality"),
  companyAddress: text("company_address"),
  pincode: text("pincode"),
  gstNumber: text("gst_number"),
  cinNumber: text("cin_number"),
  panNumber: text("pan_number"),
  isApproved: boolean("is_approved").default(false),
  isVerified: boolean("is_verified").default(false),
  subscriptionPlan: subscriptionPlanEnum("subscription_plan").default("free"),
  credits: integer("credits").default(50),
  totalHired: integer("total_hired").default(0),
  totalJobsPosted: integer("total_jobs_posted").default(0),
  freeJobsThisMonth: integer("free_jobs_this_month").default(0),
  kycDocType: text("kyc_doc_type"),
  kycDocNumber: text("kyc_doc_number"),
  kycDocUrl: text("kyc_doc_url"),
  kycStatus: text("employer_kyc_status").default("pending"),
  kycRejectionReason: text("kyc_rejection_reason"),
  contactPersonName: text("contact_person_name"),
  designation: text("designation"),
});

export const jobs = pgTable("jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  employerId: varchar("employer_id").notNull().references(() => employers.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  responsibilities: text("responsibilities"),
  locations: text("locations").array(),
  city: text("city"),
  locality: text("locality"),
  fullAddress: text("full_address"),
  pincode: text("job_pincode"),
  salaryMin: integer("salary_min"),
  salaryMax: integer("salary_max"),
  salaryType: text("salary_type").default("Fixed"),
  openings: integer("openings").default(1),
  experienceMin: integer("experience_min").default(0),
  experienceMax: integer("experience_max"),
  qualificationReq: text("qualification_req"),
  genderPref: text("gender_pref").default("Any"),
  ageMin: integer("age_min"),
  ageMax: integer("age_max"),
  jobType: jobTypeEnum("job_type").default("full_time"),
  skills: text("skills").array(),
  requiredSkills: text("required_skills").array(),
  requiredDocuments: text("required_documents").array(),
  perks: text("perks").array(),
  status: jobStatusEnum("status").default("active"),
  isBoosted: boolean("is_boosted").default(false),
  isFeatured: boolean("is_featured").default(false),
  isPremium: boolean("is_premium").default(false),
  isUrgent: boolean("is_urgent").default(false),
  isWorkFromHome: boolean("is_work_from_home").default(false),
  isVerifiedBadge: boolean("is_verified_badge").default(false),
  category: text("category"),
  companyName: text("company_name"),
  companyLogo: text("company_logo"),
  workingDays: text("working_days"),
  workingHours: text("working_hours"),
  shiftType: text("shift_type"),
  interviewType: text("interview_type"),
  interviewAddress: text("interview_address"),
  interviewCity: text("interview_city"),
  interviewLocality: text("interview_locality"),
  interviewTimings: text("interview_timings"),
  contactPhone: text("contact_phone"),
  contactEmail: text("contact_email"),
  callHourStart: integer("call_hour_start").default(10),
  callHourEnd: integer("call_hour_end").default(19),
  rejectionReason: text("rejection_reason"),
  viewCount: integer("view_count").default(0),
  applyCount: integer("apply_count").default(0),
  callCount: integer("call_count").default(0),
  applicationsCount: integer("applications_count").default(0),
  newCandidates: integer("new_candidates").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jobId: varchar("job_id").notNull().references(() => jobs.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  status: applicationStatusEnum("status").default("new"),
  appliedAt: timestamp("applied_at").defaultNow(),
  resumeUrl: text("resume_url"),
  coverLetter: text("cover_letter"),
  applicationNumber: text("application_number"),
  recruiterNote: text("recruiter_note"),
  interviewDate: timestamp("interview_date"),
  interviewLocation: text("interview_location"),
  statusUpdatedAt: timestamp("status_updated_at"),
  seekerRating: integer("seeker_rating"),
});

export const teamMembers = pgTable("team_members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  employerId: varchar("employer_id").notNull().references(() => employers.id),
  name: text("name").notNull(),
  email: text("email").notNull(),
  role: teamRoleEnum("role").default("recruiter"),
  credits: integer("credits").default(10),
  liveJobs: integer("live_jobs").default(0),
  performanceScore: integer("performance_score").default(0),
  isActive: boolean("is_active").default(true),
  joinedAt: timestamp("joined_at").defaultNow(),
  lastActive: timestamp("last_active").defaultNow(),
});

export const savedJobs = pgTable("saved_jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  jobId: varchar("job_id").notNull().references(() => jobs.id),
  savedAt: timestamp("saved_at").defaultNow(),
});

export const jobAlerts = pgTable("job_alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  categories: text("categories").array(),
  cities: text("cities").array(),
  localities: text("localities").array(),
  salaryMin: integer("salary_min"),
  jobType: text("job_type"),
  qualification: text("qualification"),
  isActive: boolean("is_active").default(true),
  channels: text("channels").array(),
  frequency: text("frequency").default("Daily"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  type: text("type").notNull(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  link: text("link"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const creditTransactions = pgTable("credit_transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  employerId: varchar("employer_id").notNull().references(() => employers.id),
  amount: integer("amount").notNull(),
  type: text("type").notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const siteSettings = pgTable("site_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const adminLogs = pgTable("admin_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  adminId: varchar("admin_id").notNull(),
  action: text("action").notNull(),
  targetType: text("target_type").notNull(),
  targetId: text("target_id"),
  details: text("details"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const reports = pgTable("reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  reporterId: varchar("reporter_id").notNull(),
  type: text("type").notNull(),
  targetId: text("target_id").notNull(),
  reason: text("reason").notNull(),
  status: text("status").default("Pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const categories = pgTable("categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
  icon: text("icon"),
  description: text("description"),
  displayOrder: integer("display_order").default(0),
  isActive: boolean("is_active").default(true),
  jobCount: integer("job_count").default(0),
});

export const cities = pgTable("cities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  state: text("state").notNull(),
  isActive: boolean("is_active").default(true),
  displayOrder: integer("display_order").default(0),
  jobCount: integer("job_count").default(0),
});

export const localities = pgTable("localities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  cityId: varchar("city_id").notNull().references(() => cities.id),
  isActive: boolean("is_active").default(true),
  displayOrder: integer("display_order").default(0),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertJobSeekerProfileSchema = createInsertSchema(jobSeekerProfiles).omit({ id: true });
export const insertEmployerSchema = createInsertSchema(employers).omit({ id: true });
export const insertJobSchema = createInsertSchema(jobs).omit({ id: true, createdAt: true, applicationsCount: true, newCandidates: true, viewCount: true, applyCount: true, callCount: true, updatedAt: true });
export const insertApplicationSchema = createInsertSchema(applications).omit({ id: true, appliedAt: true });
export const insertTeamMemberSchema = createInsertSchema(teamMembers).omit({ id: true, joinedAt: true, lastActive: true });
export const insertSavedJobSchema = createInsertSchema(savedJobs).omit({ id: true, savedAt: true });
export const insertJobAlertSchema = createInsertSchema(jobAlerts).omit({ id: true, createdAt: true });
export const insertNotificationSchema = createInsertSchema(notifications).omit({ id: true, createdAt: true });
export const insertCreditTransactionSchema = createInsertSchema(creditTransactions).omit({ id: true, createdAt: true });
export const insertCategorySchema = createInsertSchema(categories).omit({ id: true });
export const insertCitySchema = createInsertSchema(cities).omit({ id: true });
export const insertLocalitySchema = createInsertSchema(localities).omit({ id: true });
export const insertAdminLogSchema = createInsertSchema(adminLogs).omit({ id: true, createdAt: true });
export const insertReportSchema = createInsertSchema(reports).omit({ id: true, createdAt: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertJobSeekerProfile = z.infer<typeof insertJobSeekerProfileSchema>;
export type JobSeekerProfile = typeof jobSeekerProfiles.$inferSelect;
export type InsertEmployer = z.infer<typeof insertEmployerSchema>;
export type Employer = typeof employers.$inferSelect;
export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobs.$inferSelect;
export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applications.$inferSelect;
export type InsertTeamMember = z.infer<typeof insertTeamMemberSchema>;
export type TeamMember = typeof teamMembers.$inferSelect;
export type InsertSavedJob = z.infer<typeof insertSavedJobSchema>;
export type SavedJob = typeof savedJobs.$inferSelect;
export type InsertJobAlert = z.infer<typeof insertJobAlertSchema>;
export type JobAlert = typeof jobAlerts.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notifications.$inferSelect;
export type InsertCreditTransaction = z.infer<typeof insertCreditTransactionSchema>;
export type CreditTransaction = typeof creditTransactions.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type City = typeof cities.$inferSelect;
export type InsertCity = z.infer<typeof insertCitySchema>;
export type Locality = typeof localities.$inferSelect;
export type InsertLocality = z.infer<typeof insertLocalitySchema>;
export type AdminLog = typeof adminLogs.$inferSelect;
export type Report = typeof reports.$inferSelect;
export type SiteSetting = typeof siteSettings.$inferSelect;
