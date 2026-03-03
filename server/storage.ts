import {
  type User, type InsertUser,
  type Job, type InsertJob,
  type Application, type InsertApplication,
  type TeamMember, type InsertTeamMember,
  type Employer, type InsertEmployer,
  type JobSeekerProfile, type InsertJobSeekerProfile,
  type SavedJob, type InsertSavedJob,
  type Category, type InsertCategory,
  type City, type InsertCity,
  type Locality, type InsertLocality,
  type Notification, type InsertNotification,
  type JobAlert, type InsertJobAlert,
  type CreditTransaction, type InsertCreditTransaction,
  users, jobs, applications, teamMembers, employers, jobSeekerProfiles, savedJobs,
  categories, cities, localities, notifications, jobAlerts, creditTransactions,
  siteSettings, adminLogs, reports,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, ilike, and, sql } from "drizzle-orm";
import { JOB_CATEGORIES, CITIES_WITH_LOCALITIES } from "./seed-data";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByPhone(phone: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;

  getJobs(): Promise<Job[]>;
  getFeaturedJobs(): Promise<Job[]>;
  getJob(id: string): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: string, data: Partial<Job>): Promise<Job | undefined>;

  getApplications(): Promise<Application[]>;
  getApplicationsByJob(jobId: string): Promise<Application[]>;
  getApplicationsByUser(userId: string): Promise<Application[]>;
  createApplication(app: InsertApplication): Promise<Application>;
  updateApplicationStatus(id: string, status: string): Promise<Application | undefined>;

  getTeamMembers(): Promise<TeamMember[]>;
  createTeamMember(member: InsertTeamMember): Promise<TeamMember>;

  getEmployers(): Promise<Employer[]>;
  getEmployer(id: string): Promise<Employer | undefined>;
  createEmployer(employer: InsertEmployer): Promise<Employer>;
  updateEmployer(id: string, data: Partial<Employer>): Promise<Employer | undefined>;

  getCategories(): Promise<Category[]>;
  getCities(): Promise<City[]>;
  getLocalitiesByCity(cityId: string): Promise<Locality[]>;

  getJobSeekerProfile(userId: string): Promise<JobSeekerProfile | undefined>;
  createJobSeekerProfile(profile: InsertJobSeekerProfile): Promise<JobSeekerProfile>;
  updateJobSeekerProfile(id: string, data: Partial<JobSeekerProfile>): Promise<JobSeekerProfile | undefined>;

  getSavedJobs(userId: string): Promise<SavedJob[]>;
  saveJob(data: InsertSavedJob): Promise<SavedJob>;
  unsaveJob(userId: string, jobId: string): Promise<void>;

  getNotifications(userId: string): Promise<Notification[]>;
  createNotification(data: InsertNotification): Promise<Notification>;

  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByPhone(phone: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.phone, phone));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const [user] = await db.update(users).set(data).where(eq(users.id, id)).returning();
    return user;
  }

  async getJobs(): Promise<Job[]> {
    return db.select().from(jobs).orderBy(desc(jobs.createdAt));
  }

  async getFeaturedJobs(): Promise<Job[]> {
    return db.select().from(jobs).where(eq(jobs.status, "active")).orderBy(desc(jobs.isBoosted), desc(jobs.isFeatured), desc(jobs.createdAt)).limit(12);
  }

  async getJob(id: string): Promise<Job | undefined> {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
    return job;
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const [job] = await db.insert(jobs).values(insertJob).returning();
    return job;
  }

  async updateJob(id: string, data: Partial<Job>): Promise<Job | undefined> {
    const [job] = await db.update(jobs).set(data).where(eq(jobs.id, id)).returning();
    return job;
  }

  async getApplications(): Promise<Application[]> {
    return db.select().from(applications).orderBy(desc(applications.appliedAt));
  }

  async getApplicationsByJob(jobId: string): Promise<Application[]> {
    return db.select().from(applications).where(eq(applications.jobId, jobId));
  }

  async getApplicationsByUser(userId: string): Promise<Application[]> {
    return db.select().from(applications).where(eq(applications.userId, userId));
  }

  async createApplication(insertApp: InsertApplication): Promise<Application> {
    const appNumber = `APP-${Date.now().toString(36).toUpperCase()}`;
    const [app] = await db.insert(applications).values({
      ...insertApp,
      applicationNumber: appNumber,
    }).returning();
    if (app.jobId) {
      await db.update(jobs).set({
        applicationsCount: sql`COALESCE(${jobs.applicationsCount}, 0) + 1`,
        newCandidates: sql`COALESCE(${jobs.newCandidates}, 0) + 1`,
      }).where(eq(jobs.id, app.jobId));
    }
    return app;
  }

  async updateApplicationStatus(id: string, status: string): Promise<Application | undefined> {
    const [app] = await db.update(applications).set({ status: status as any, statusUpdatedAt: new Date() }).where(eq(applications.id, id)).returning();
    return app;
  }

  async getTeamMembers(): Promise<TeamMember[]> {
    return db.select().from(teamMembers).orderBy(desc(teamMembers.joinedAt));
  }

  async createTeamMember(insertMember: InsertTeamMember): Promise<TeamMember> {
    const [member] = await db.insert(teamMembers).values(insertMember).returning();
    return member;
  }

  async getEmployers(): Promise<Employer[]> {
    return db.select().from(employers);
  }

  async getEmployer(id: string): Promise<Employer | undefined> {
    const [employer] = await db.select().from(employers).where(eq(employers.id, id));
    return employer;
  }

  async createEmployer(insertEmployer: InsertEmployer): Promise<Employer> {
    const [employer] = await db.insert(employers).values(insertEmployer).returning();
    return employer;
  }

  async updateEmployer(id: string, data: Partial<Employer>): Promise<Employer | undefined> {
    const [employer] = await db.update(employers).set(data).where(eq(employers.id, id)).returning();
    return employer;
  }

  async getCategories(): Promise<Category[]> {
    return db.select().from(categories).orderBy(categories.displayOrder);
  }

  async getCities(): Promise<City[]> {
    return db.select().from(cities).orderBy(cities.displayOrder);
  }

  async getLocalitiesByCity(cityId: string): Promise<Locality[]> {
    return db.select().from(localities).where(eq(localities.cityId, cityId)).orderBy(localities.displayOrder);
  }

  async getJobSeekerProfile(userId: string): Promise<JobSeekerProfile | undefined> {
    const [profile] = await db.select().from(jobSeekerProfiles).where(eq(jobSeekerProfiles.userId, userId));
    return profile;
  }

  async createJobSeekerProfile(profile: InsertJobSeekerProfile): Promise<JobSeekerProfile> {
    const [p] = await db.insert(jobSeekerProfiles).values(profile).returning();
    return p;
  }

  async updateJobSeekerProfile(id: string, data: Partial<JobSeekerProfile>): Promise<JobSeekerProfile | undefined> {
    const [p] = await db.update(jobSeekerProfiles).set(data).where(eq(jobSeekerProfiles.id, id)).returning();
    return p;
  }

  async getSavedJobs(userId: string): Promise<SavedJob[]> {
    return db.select().from(savedJobs).where(eq(savedJobs.userId, userId));
  }

  async saveJob(data: InsertSavedJob): Promise<SavedJob> {
    const [saved] = await db.insert(savedJobs).values(data).returning();
    return saved;
  }

  async unsaveJob(userId: string, jobId: string): Promise<void> {
    await db.delete(savedJobs).where(and(eq(savedJobs.userId, userId), eq(savedJobs.jobId, jobId)));
  }

  async getNotifications(userId: string): Promise<Notification[]> {
    return db.select().from(notifications).where(eq(notifications.userId, userId)).orderBy(desc(notifications.createdAt));
  }

  async createNotification(data: InsertNotification): Promise<Notification> {
    const [n] = await db.insert(notifications).values(data).returning();
    return n;
  }

  async seedData(): Promise<void> {
    const existingCategories = await db.select().from(categories).limit(1);
    if (existingCategories.length === 0) {
      const categoryValues = JOB_CATEGORIES.map((cat, i) => ({
        name: cat.name,
        slug: cat.slug,
        icon: cat.icon,
        displayOrder: i + 1,
        isActive: true,
        jobCount: Math.floor(Math.random() * 500) + 50,
      }));
      await db.insert(categories).values(categoryValues);
    }

    const existingCities = await db.select().from(cities).limit(1);
    if (existingCities.length === 0) {
      let order = 1;
      for (const [cityName, cityData] of Object.entries(CITIES_WITH_LOCALITIES)) {
        const [insertedCity] = await db.insert(cities).values({
          name: cityName,
          state: cityData.state,
          isActive: true,
          displayOrder: order++,
          jobCount: Math.floor(Math.random() * 2000) + 100,
        }).returning();

        const localityValues = cityData.localities.map((loc, i) => ({
          name: loc,
          cityId: insertedCity.id,
          isActive: true,
          displayOrder: i + 1,
        }));
        if (localityValues.length > 0) {
          await db.insert(localities).values(localityValues);
        }
      }
    }

    const existingJobs = await db.select().from(jobs).limit(1);
    if (existingJobs.length > 0) return;

    const [adminUser] = await db.insert(users).values({
      username: "admin@thecretitude.com",
      password: "Admin@123",
      email: "admin@thecretitude.com",
      fullName: "Super Admin",
      role: "admin",
      city: "Delhi",
      state: "Delhi",
      isVerified: true,
      isActive: true,
      isOtpVerified: true,
    }).returning();

    const [demoUser] = await db.insert(users).values({
      username: "demo_employer",
      password: "demo123",
      email: "employer@cretitude.com",
      phone: "9876543210",
      fullName: "The Cretitude Admin",
      role: "employer",
      city: "Delhi",
      state: "Delhi",
      isVerified: true,
      isActive: true,
    }).returning();

    const [seekerUser] = await db.insert(users).values({
      username: "demo_seeker",
      password: "demo123",
      email: "seeker@cretitude.com",
      phone: "9876543211",
      fullName: "Rahul Kumar",
      role: "job_seeker",
      city: "Noida",
      state: "Uttar Pradesh",
      isVerified: true,
      isActive: true,
    }).returning();

    await db.insert(jobSeekerProfiles).values({
      userId: seekerUser.id,
      expectedSalary: 25000,
      expectedSalaryMin: 20000,
      expectedSalaryMax: 35000,
      experienceYears: 2,
      experienceMonths: 6,
      experienceType: "Experienced",
      skills: ["Communication", "Sales", "MS Office", "Hindi", "English"],
      languages: ["Hindi", "English"],
      education: "B.A / B.Sc / B.Com (Graduation)",
      passingYear: 2022,
      collegeName: "Delhi University",
      fieldOfStudy: "Bachelor of Commerce",
      profileStrength: 75,
      gender: "Male",
      currentCity: "Noida",
      currentLocality: "Sector 62",
      preferredCity: "Delhi",
      preferredLocalities: ["Connaught Place", "Nehru Place", "Saket"],
      preferredJobTypes: ["full_time"],
      preferredCategories: ["Sales / Business Development", "Customer Support / TeleCaller"],
      preferredShift: "Day",
      noticePeriod: "Immediately Available",
      lastCompanyName: "QuickHire India",
      lastDesignation: "Sales Executive",
      currentSalary: 18000,
      documentsAvailable: ["Aadhaar Card", "PAN Card", "10th Certificate", "12th Certificate", "Graduation Degree"],
      isAvailable: true,
      jobAlertEnabled: true,
    });

    const [demoEmployer] = await db.insert(employers).values({
      userId: demoUser.id,
      companyName: "The Cretitude",
      industry: "IT / Software / Technology",
      companySize: "51-200",
      companyType: "Private Limited Company",
      companyCity: "Delhi",
      companyLocality: "Connaught Place",
      companyAddress: "123 Business Tower, CP, New Delhi",
      companyDescription: "India's leading AI-powered recruitment platform connecting job seekers with verified employers.",
      isApproved: true,
      isVerified: true,
      subscriptionPlan: "gold",
      credits: 2450,
      totalHired: 156,
      totalJobsPosted: 45,
      kycStatus: "verified",
      contactPersonName: "Rajesh Kumar",
      designation: "HR Manager",
      pincode: "110001",
    }).returning();

    const companiesData = [
      { name: "Swiggy", industry: "Food & Beverage / Restaurant / Hotel" },
      { name: "BigBasket", industry: "Retail / E-Commerce" },
      { name: "Zomato", industry: "Food & Beverage / Restaurant / Hotel" },
      { name: "Bajaj Finance", industry: "Banking / Finance / Insurance (BFSI)" },
      { name: "Blue Dart", industry: "Logistics / Supply Chain / Courier" },
      { name: "EduStar Academy", industry: "Education / Coaching / Training" },
      { name: "LeadMax Digital", industry: "Media / Advertising / PR" },
      { name: "Waasol Energy", industry: "Manufacturing / Production" },
      { name: "QuickHire India", industry: "IT / Software / Technology" },
    ];

    const seedJobs: InsertJob[] = [
      {
        employerId: demoEmployer.id,
        title: "Delivery Executive",
        description: "Join our delivery team and earn well with flexible hours. Pick up and deliver food orders in your locality.\n\nResponsibilities:\n- Pick up orders from restaurants\n- Deliver to customers within time\n- Maintain delivery quality\n- Use navigation app for routes",
        responsibilities: "Pick up and deliver orders on time\nMaintain customer satisfaction\nFollow traffic rules\nKeep delivery bag clean",
        city: "Delhi",
        locality: "Connaught Place",
        locations: ["Delhi", "Noida", "Gurgaon"],
        salaryMin: 15000, salaryMax: 25000,
        salaryType: "Fixed+Incentive",
        openings: 50,
        experienceMin: 0, experienceMax: 2,
        jobType: "full_time",
        skills: ["Driving", "Navigation", "Customer Service"],
        requiredSkills: ["Two Wheeler License", "Smartphone"],
        requiredDocuments: ["Aadhaar Card", "Driving License"],
        perks: ["Incentives", "Fuel Reimbursement", "Health Insurance"],
        status: "active",
        isBoosted: true, isFeatured: true, isUrgent: true,
        isVerifiedBadge: true,
        category: "Delivery",
        companyName: "Swiggy",
        workingDays: "Mon-Sun", workingHours: "10 AM - 10 PM",
        shiftType: "Rotational",
        interviewType: "Walkin",
        contactPhone: "9876543210",
        callHourStart: 10, callHourEnd: 19,
        qualificationReq: "10th Pass (SSC/Matriculation)",
        genderPref: "Any",
        applicationsCount: 120, newCandidates: 35,
        viewCount: 450,
      },
      {
        employerId: demoEmployer.id,
        title: "Telecalling Executive",
        description: "We are looking for an experienced Telecalling Executive. Make outbound calls, explain services, and generate quality leads.\n\nRequirements:\n- Excellent communication in Hindi and English\n- Previous telecalling experience preferred\n- Target-oriented mindset",
        responsibilities: "Make 100+ outbound calls daily\nExplain products and services\nGenerate and qualify leads\nMaintain call records",
        city: "Noida",
        locality: "Sector 62",
        locations: ["Noida", "Delhi", "Gurgaon"],
        salaryMin: 15000, salaryMax: 25000,
        salaryType: "Fixed+Incentive",
        openings: 15,
        experienceMin: 0, experienceMax: 3,
        jobType: "full_time",
        skills: ["Communication", "Telecalling", "Sales", "Hindi", "Lead Generation"],
        requiredSkills: ["Communication", "Hindi", "English"],
        perks: ["Provident Fund (PF)", "ESI", "Incentives", "Yearly Bonus"],
        status: "active",
        isBoosted: true, isFeatured: true,
        isVerifiedBadge: true,
        category: "Telesales / Telemarketing",
        companyName: "The Cretitude",
        workingDays: "Mon-Sat", workingHours: "9:30 AM - 6:30 PM",
        shiftType: "Day",
        interviewType: "Walkin",
        contactPhone: "9876543210",
        qualificationReq: "12th Pass (HSC/Intermediate)",
        applicationsCount: 45, newCandidates: 12,
        viewCount: 280,
      },
      {
        employerId: demoEmployer.id,
        title: "Admission Counsellor",
        description: "Join our EdTech partner as an Admission Counsellor. Guide students through the admission process for various courses.",
        responsibilities: "Counsel students about courses\nHandle walk-in and telephonic inquiries\nConvert inquiries into admissions\nAchieve monthly targets",
        city: "Lucknow",
        locality: "Hazratganj",
        locations: ["Lucknow", "Kanpur"],
        salaryMin: 18000, salaryMax: 30000,
        salaryType: "Fixed+Incentive",
        openings: 10,
        experienceMin: 1, experienceMax: 4,
        jobType: "full_time",
        skills: ["Counselling", "Communication", "Sales", "CRM"],
        requiredSkills: ["Communication", "Counselling"],
        perks: ["Provident Fund (PF)", "Health Insurance", "Incentives"],
        status: "active",
        isBoosted: true,
        category: "Teacher / Tutor",
        companyName: "EduStar Academy",
        workingDays: "Mon-Sat", workingHours: "9 AM - 6 PM",
        shiftType: "Day",
        interviewType: "Scheduled",
        contactPhone: "9876543212",
        qualificationReq: "B.A / B.Sc / B.Com (Graduation)",
        applicationsCount: 32, newCandidates: 8,
        viewCount: 180,
      },
      {
        employerId: demoEmployer.id,
        title: "Security Guard",
        description: "We are hiring security guards for our corporate office locations across Mumbai. Must be physically fit and alert.",
        responsibilities: "Monitor CCTV cameras\nControl entry/exit of visitors\nPatrol premises\nMaintain log books",
        city: "Mumbai",
        locality: "Andheri East",
        locations: ["Mumbai"],
        salaryMin: 12000, salaryMax: 18000,
        salaryType: "Fixed",
        openings: 25,
        experienceMin: 0, experienceMax: 5,
        jobType: "full_time",
        skills: ["Security", "Vigilance", "Physical Fitness"],
        requiredDocuments: ["Aadhaar Card", "Police Clearance Certificate"],
        perks: ["Provident Fund (PF)", "ESI", "Accommodation"],
        status: "active",
        isUrgent: true,
        category: "Security Guard",
        companyName: "QuickHire India",
        workingDays: "Mon-Sun", workingHours: "12 hr shifts",
        shiftType: "Rotational",
        interviewType: "Walkin",
        contactPhone: "9876543213",
        qualificationReq: "10th Pass (SSC/Matriculation)",
        genderPref: "Male",
        applicationsCount: 68, newCandidates: 22,
        viewCount: 320,
      },
      {
        employerId: demoEmployer.id,
        title: "Digital Marketing Executive",
        description: "Manage online presence and run campaigns across Meta, Google, and YouTube. Analyze performance and optimize ROI.",
        responsibilities: "Plan and execute digital campaigns\nManage social media accounts\nRun Meta and Google Ads\nGenerate reports",
        city: "Bangalore",
        locality: "Koramangala 4th Block",
        locations: ["Bangalore", "Pune"],
        salaryMin: 25000, salaryMax: 45000,
        salaryType: "Fixed",
        openings: 3,
        experienceMin: 1, experienceMax: 3,
        jobType: "full_time",
        skills: ["Digital Marketing", "Meta Ads", "Google Ads", "SEO", "Social Media"],
        requiredSkills: ["Meta Ads", "Google Ads", "SEO"],
        perks: ["Health Insurance", "Laptop", "Leave Benefits", "Yearly Bonus"],
        status: "active",
        isBoosted: true, isPremium: true,
        isVerifiedBadge: true,
        category: "Digital Marketing",
        companyName: "LeadMax Digital",
        workingDays: "Mon-Fri", workingHours: "10 AM - 7 PM",
        shiftType: "Day",
        interviewType: "Video",
        contactPhone: "9876543214",
        qualificationReq: "B.A / B.Sc / B.Com (Graduation)",
        applicationsCount: 18, newCandidates: 5,
        viewCount: 150,
      },
      {
        employerId: demoEmployer.id,
        title: "Field Sales Representative - Solar Energy",
        description: "Join Waasol Energy as a Solar Sales Representative. Great opportunity in renewable energy sector.",
        responsibilities: "Generate leads for solar installations\nVisit potential customers\nExplain solar energy benefits\nClose deals",
        city: "Jaipur",
        locality: "Malviya Nagar",
        locations: ["Jaipur", "Chandigarh"],
        salaryMin: 20000, salaryMax: 40000,
        salaryType: "Fixed+Incentive",
        openings: 8,
        experienceMin: 1, experienceMax: 5,
        jobType: "full_time",
        skills: ["Sales", "Field Sales", "Negotiation", "Solar Energy"],
        perks: ["Incentives", "Fuel Reimbursement", "Mobile"],
        status: "active",
        category: "Field Sales",
        companyName: "Waasol Energy",
        workingDays: "Mon-Sat", workingHours: "9 AM - 6 PM",
        shiftType: "Day",
        interviewType: "Telephonic",
        contactPhone: "9876543215",
        qualificationReq: "12th Pass (HSC/Intermediate)",
        applicationsCount: 22, newCandidates: 7,
        viewCount: 130,
      },
      {
        employerId: demoEmployer.id,
        title: "Customer Support Executive",
        description: "Handle customer queries and ensure excellent service. Freshers welcome with good communication skills.",
        responsibilities: "Answer customer calls and emails\nResolve issues and complaints\nDocument interactions\nMaintain satisfaction scores",
        city: "Noida",
        locality: "Sector 63",
        locations: ["Noida", "Gurgaon"],
        salaryMin: 12000, salaryMax: 20000,
        salaryType: "Fixed",
        openings: 20,
        experienceMin: 0, experienceMax: 2,
        jobType: "full_time",
        skills: ["Customer Service", "Communication", "Problem Solving", "Hindi", "English"],
        perks: ["Provident Fund (PF)", "ESI", "Transport"],
        status: "active",
        isFeatured: true,
        category: "Customer Support / TeleCaller",
        companyName: "QuickHire India",
        workingDays: "Mon-Sat", workingHours: "9 AM - 6 PM",
        shiftType: "Day",
        interviewType: "Walkin",
        contactPhone: "9876543216",
        qualificationReq: "12th Pass (HSC/Intermediate)",
        applicationsCount: 55, newCandidates: 20,
        viewCount: 400,
      },
      {
        employerId: demoEmployer.id,
        title: "Content Writer - Remote",
        description: "Create engaging content for blog, social media, and marketing campaigns. Work from home opportunity.",
        responsibilities: "Write blog posts and articles\nCreate social media content\nSEO-optimized writing\nResearch industry trends",
        city: "Remote",
        locations: ["Remote", "Work From Home"],
        salaryMin: 15000, salaryMax: 30000,
        salaryType: "Fixed",
        openings: 4,
        experienceMin: 1, experienceMax: 3,
        jobType: "remote",
        isWorkFromHome: true,
        skills: ["Content Writing", "SEO", "Blogging", "Social Media", "English"],
        perks: ["Laptop", "Leave Benefits"],
        status: "active",
        category: "Content Writer",
        companyName: "The Cretitude",
        workingDays: "Mon-Fri", workingHours: "Flexible",
        shiftType: "Day",
        interviewType: "Video",
        contactPhone: "9876543217",
        qualificationReq: "B.A / B.Sc / B.Com (Graduation)",
        applicationsCount: 35, newCandidates: 10,
        viewCount: 220,
      },
      {
        employerId: demoEmployer.id,
        title: "Warehouse Helper",
        description: "Loading, unloading, and sorting packages in our warehouse. Physical fitness required.",
        responsibilities: "Load and unload packages\nSort items by destination\nMaintain cleanliness\nFollow safety protocols",
        city: "Gurgaon",
        locality: "Manesar",
        locations: ["Gurgaon", "Delhi"],
        salaryMin: 10000, salaryMax: 15000,
        salaryType: "Fixed",
        openings: 30,
        experienceMin: 0, experienceMax: 1,
        jobType: "full_time",
        skills: ["Physical Fitness", "Warehouse Operations"],
        requiredDocuments: ["Aadhaar Card"],
        perks: ["Provident Fund (PF)", "ESI", "Lunch/Dinner"],
        status: "active",
        isUrgent: true,
        category: "Warehouse / Logistics",
        companyName: "Blue Dart",
        workingDays: "Mon-Sat", workingHours: "8 AM - 5 PM",
        shiftType: "Day",
        interviewType: "Walkin",
        contactPhone: "9876543218",
        qualificationReq: "Below 10th Pass",
        genderPref: "Male",
        applicationsCount: 85, newCandidates: 30,
        viewCount: 500,
      },
      {
        employerId: demoEmployer.id,
        title: "Business Development Manager",
        description: "Lead business development for our recruitment services. Build client relationships and achieve revenue targets.",
        responsibilities: "Identify and acquire corporate clients\nBuild client relationships\nDevelop proposals\nManage BDE team",
        city: "Mumbai",
        locality: "Andheri West",
        locations: ["Mumbai", "Delhi", "Hyderabad"],
        salaryMin: 40000, salaryMax: 70000,
        salaryType: "Fixed+Incentive",
        openings: 2,
        experienceMin: 3, experienceMax: 7,
        jobType: "full_time",
        skills: ["Business Development", "B2B Sales", "Client Management", "Leadership"],
        perks: ["Health Insurance", "Laptop", "Fuel Reimbursement", "Yearly Bonus", "Commission"],
        status: "active",
        isPremium: true, isFeatured: true,
        isVerifiedBadge: true,
        category: "Sales / Business Development",
        companyName: "The Cretitude",
        workingDays: "Mon-Fri", workingHours: "9:30 AM - 6:30 PM",
        shiftType: "Day",
        interviewType: "Scheduled",
        contactPhone: "9876543219",
        qualificationReq: "MBA / PGDM / MMS",
        applicationsCount: 15, newCandidates: 4,
        viewCount: 110,
      },
      {
        employerId: demoEmployer.id,
        title: "Accountant",
        description: "Manage accounts, GST filing, and financial records for our growing company.",
        responsibilities: "Maintain books of accounts\nGST filing and compliance\nPrepare MIS reports\nHandle bank reconciliation",
        city: "Ahmedabad",
        locality: "SG Highway",
        locations: ["Ahmedabad"],
        salaryMin: 20000, salaryMax: 35000,
        salaryType: "Fixed",
        openings: 2,
        experienceMin: 2, experienceMax: 5,
        jobType: "full_time",
        skills: ["Accounting", "GST", "Tally", "MS Excel"],
        perks: ["Provident Fund (PF)", "Health Insurance", "Leave Benefits"],
        status: "active",
        category: "Accountant",
        companyName: "Bajaj Finance",
        workingDays: "Mon-Sat", workingHours: "10 AM - 6 PM",
        shiftType: "Day",
        interviewType: "Scheduled",
        contactPhone: "9876543220",
        qualificationReq: "B.A / B.Sc / B.Com (Graduation)",
        applicationsCount: 28, newCandidates: 9,
        viewCount: 170,
      },
      {
        employerId: demoEmployer.id,
        title: "Cook / Chef",
        description: "Experienced cook needed for our restaurant chain. Must know North Indian and Chinese cuisine.",
        responsibilities: "Prepare dishes as per menu\nMaintain hygiene standards\nManage kitchen inventory\nTrain junior cooks",
        city: "Chennai",
        locality: "T Nagar",
        locations: ["Chennai"],
        salaryMin: 18000, salaryMax: 28000,
        salaryType: "Fixed",
        openings: 5,
        experienceMin: 2, experienceMax: 8,
        jobType: "full_time",
        skills: ["Cooking", "North Indian Cuisine", "Chinese Cuisine", "Kitchen Management"],
        perks: ["Lunch/Dinner", "Accommodation", "ESI"],
        status: "active",
        category: "Cook / Chef",
        companyName: "Zomato",
        workingDays: "Mon-Sun", workingHours: "Split shifts",
        shiftType: "Rotational",
        interviewType: "Walkin",
        contactPhone: "9876543221",
        qualificationReq: "Below 10th Pass",
        applicationsCount: 14, newCandidates: 6,
        viewCount: 90,
      },
    ];

    const insertedJobs = await db.insert(jobs).values(seedJobs).returning();

    const statuses: Array<"new" | "to_review" | "shortlisted" | "interview" | "hired" | "rejected"> = [
      "new", "new", "to_review", "to_review", "shortlisted",
      "shortlisted", "interview", "hired", "rejected", "new",
      "to_review", "new",
    ];

    const applicationSeeds: InsertApplication[] = [];
    for (let i = 0; i < 12; i++) {
      applicationSeeds.push({
        jobId: insertedJobs[i % insertedJobs.length].id,
        userId: seekerUser.id,
        status: statuses[i],
        applicationNumber: `APP-${(Date.now() + i).toString(36).toUpperCase()}`,
      });
    }
    await db.insert(applications).values(applicationSeeds);

    const teamSeeds: InsertTeamMember[] = [
      { employerId: demoEmployer.id, name: "Priya Sharma", email: "priya@cretitude.com", role: "recruiter", credits: 150, liveJobs: 5, performanceScore: 85, isActive: true },
      { employerId: demoEmployer.id, name: "Amit Kumar", email: "amit@cretitude.com", role: "telecaller", credits: 80, liveJobs: 3, performanceScore: 72, isActive: true },
      { employerId: demoEmployer.id, name: "Neha Gupta", email: "neha@cretitude.com", role: "hr", credits: 200, liveJobs: 8, performanceScore: 91, isActive: true },
      { employerId: demoEmployer.id, name: "Rohit Jain", email: "rohit@cretitude.com", role: "manager", credits: 300, liveJobs: 12, performanceScore: 88, isActive: false },
      { employerId: demoEmployer.id, name: "Kavita Mishra", email: "kavita@cretitude.com", role: "viewer", credits: 20, liveJobs: 0, performanceScore: 45, isActive: true },
    ];
    await db.insert(teamMembers).values(teamSeeds);
  }
}

export const storage = new DatabaseStorage();
