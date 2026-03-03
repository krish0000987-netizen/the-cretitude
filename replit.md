# THE CRETITUDE - AI Powered Job Portal & CRM System

## Overview
THE CRETITUDE is an AI-powered job portal and CRM system designed for recruiters, employers, and job seekers in India. Built with a modern SaaS UI inspired by JobHai, LinkedIn Recruiter, and Stripe. Supports telecalling hiring, admission counsellor hiring, HR hiring, and lead generation campaigns.

## Tech Stack
- **Frontend**: React + TypeScript + Tailwind CSS + Shadcn UI
- **Backend**: Express.js (Node.js)
- **Database**: PostgreSQL with Drizzle ORM
- **Routing**: Wouter (client-side)
- **State Management**: TanStack React Query
- **Theme**: Light/Dark mode with Inter font

## Project Structure
```
client/src/
  App.tsx              - Main app with routing
  pages/
    landing.tsx        - Public landing page with hero, featured jobs, categories
    jobs.tsx           - Job search/listing page with filters
    job-detail.tsx     - Individual job detail page with apply
    employer-dashboard.tsx - Employer KPI dashboard
    employer-jobs.tsx  - Employer job management with post job dialog
    employer-candidates.tsx - Candidate CRM with kanban pipeline
    employer-team.tsx  - Team management table
    employer-credits.tsx - Credits & subscription plans
    employer-analytics.tsx - Analytics with charts
    admin-dashboard.tsx - Admin panel overview
    seeker-dashboard.tsx - Job seeker dashboard with profile & applications
  components/
    theme-provider.tsx - Light/dark theme context
    app-sidebar.tsx    - Sidebar navigation for employer panel
    employer-layout.tsx - Layout wrapper for employer/admin pages
server/
  db.ts              - PostgreSQL connection
  storage.ts         - Database storage layer with seed data
  routes.ts          - API endpoints
shared/
  schema.ts          - Drizzle schema definitions
```

## API Routes
- `GET /api/jobs` - List all jobs
- `GET /api/jobs/featured` - Featured/active jobs
- `GET /api/jobs/:id` - Job details
- `POST /api/jobs` - Create job
- `PATCH /api/jobs/:id` - Update job
- `POST /api/jobs/:id/apply` - Apply to job
- `GET /api/applications` - List all applications
- `PATCH /api/applications/:id` - Update application status
- `GET /api/team` - List team members
- `POST /api/team` - Add team member
- `GET /api/employers` - List employers
- `POST /api/razorpay/create-order` - Create Razorpay payment order
- `POST /api/razorpay/verify-payment` - Verify Razorpay payment signature

## Payment Integration
- **Razorpay** payment gateway integrated for subscription plans
- Requires `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` secrets
- Checkout script loaded from `https://checkout.razorpay.com/v1/checkout.js`
- Subscription plans: Free (₹0), Silver (₹2,999), Gold (₹7,999), Enterprise (₹19,999)
- Payment flow: Frontend creates order → Razorpay checkout opens → Payment verified on backend via HMAC signature

## Admin Panel Pages (All Fully Functional)
- `/admin` - Dashboard overview
- `/admin/leads` - Lead management (search, filters, quick filters, add new lead dialog, export CSV, call/WhatsApp/view actions)
- `/admin/accounts` - Account management (search, filter by category/type/account, export CSV)
- `/admin/candidates` - Candidates Database (search, 5 filter selects, export CSV, import CSV, call/WhatsApp/view actions)
- `/admin/employers` - Manage Employers (search, filter by plan/status/industry, export CSV, approve/suspend/view/edit actions)
- `/admin/pages` - Manage Pages with SEO (search, filter by template/status, create page dialog, copy slug, preview/edit/delete)
- `/admin/staff` - Staff/Admins (search, filter by dept/role/status, add staff dialog, export CSV, view/edit/delete)
- `/admin/salary` - Staff Salary (process salary, export CSV, pay pending, view details)
- `/admin/permissions` - Staff Permissions (toggle permission switches, save changes, delete role, create custom role)
- `/admin/analytics` - Site Analytics (via admin-pages tabs)
- `/admin/blog` - Blog Management (search, add post, edit/delete, export CSV)
- `/admin/admin-logs` - Admin Action Logs (export CSV)
- `/admin/activity-logs` - Activity Logs (filter)
- `/admin/emails` - Email Templates (search, add template, edit/view, export CSV)
- `/admin/ca-report` - CA Report (export CSV)
- `/admin/projects` - Project Management (add project)
- `/admin/job-sheet` - Job Sheet/Task Tracker (add task, export CSV)
- `/admin/settings` - System Settings (save general settings, update integration keys)

## Employer Features (All Functional)
- Post new job with full form validation
- Search/filter jobs by title
- Edit, Boost, Share (clipboard), View candidates buttons per job
- Team management with add member dialog
- Credits/subscription with Razorpay payment

## Database Tables
- users, job_seeker_profiles, employers, jobs, applications, team_members, saved_jobs

## User Preferences
- Royal Blue primary color theme
- Inter/Poppins font family
- Dark mode support
- Premium SaaS-style UI
