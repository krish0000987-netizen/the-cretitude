# Objective
Make all buttons and features across the entire website functional and usable. Every button, search, filter, export, import, action button, dialog form submission, and interactive element should do something meaningful when clicked.

# Tasks

### T001: Make admin-candidates.tsx fully functional
- **Blocked By**: []
- **Details**:
  - Add state management for all filter selects (city, category, experience, qualification, status)
  - Wire up Search button to filter the candidates table based on all selected filters and search text
  - Wire up Reset button to clear all filters
  - Add Export button functionality: generate and download CSV of candidates data
  - Add Import CSV button: open file picker, show toast on file selection
  - Wire up action buttons per candidate row:
    - View: show toast with "Viewing {name}'s profile"
    - Call: open `tel:` link with candidate phone
    - WhatsApp: open `https://wa.me/91{phone}` link
  - Make the search text input filter in real-time as user types
  - Files: [client/src/pages/admin-candidates.tsx]
  - Acceptance: All filter selects work, Search/Reset buttons filter table, Export downloads CSV, Import opens file picker, action buttons work

### T002: Make admin-leads.tsx fully functional
- **Blocked By**: []
- **Details**:
  - Add state for filters: admin select, status select, date range, quick filter buttons, search text
  - Wire up quick filter buttons (Today, Yesterday, 7 Days, etc.) to filter leads by date
  - Wire Search & Filter button to apply all filters to the leads table
  - Wire Reset All button to clear all filters
  - Wire Export CSV: download leads as CSV
  - Add New lead button: open a dialog with lead form fields (name, phone, email, city, source, status, assignedTo), show toast on submit
  - Import button: open file picker, toast
  - Call Logs button: show toast "Call logs feature"
  - Bulk Change button: show toast "Select leads first"
  - Row actions: Call opens tel:, WhatsApp opens wa.me, View shows toast
  - Files: [client/src/pages/admin-leads.tsx]
  - Acceptance: All filters work, buttons show toasts/download/open links, add new lead dialog works

### T003: Make admin-accounts.tsx fully functional
- **Blocked By**: []
- **Details**:
  - Add state for all filter selects (category, type, account type) and search/source inputs
  - Wire Search Accounts button to filter transactions table
  - Wire Export button to download transactions as CSV
  - Make search text filter real-time
  - Files: [client/src/pages/admin-accounts.tsx]
  - Acceptance: All filters work, export downloads CSV

### T004: Make admin-employers.tsx fully functional
- **Blocked By**: []
- **Details**:
  - Add state for filter selects (plan, status, industry) and search text
  - Wire Search button to filter employers table
  - Wire Export Report button to download CSV
  - Wire row action buttons:
    - View: toast "Viewing {company}"
    - Edit: toast "Editing {company}"
    - Approve: change status to Approved with toast
    - Suspend: change status to Suspended with toast
  - Files: [client/src/pages/admin-employers.tsx]
  - Acceptance: All filters, exports, and action buttons work

### T005: Make admin-staff.tsx, admin-staff-salary.tsx, admin-manage-pages.tsx, and admin-permissions.tsx fully functional
- **Blocked By**: []
- **Details**:
  - **admin-staff.tsx**:
    - Wire search input and department/role/status filter selects to filter staff table
    - Wire Export button to download staff CSV
    - Wire Add Staff Member dialog: collect form values and add to local state, show success toast, close dialog
    - Wire row actions: View/Edit show toast, Delete removes from local state with toast
  - **admin-staff-salary.tsx**:
    - Wire Process Salary button: show toast "Processing salary for {month}"
    - Wire Export button: download salary data as CSV
    - Wire Pay button for pending salaries: mark as Paid with toast
    - Wire View buttons: show toast with salary details
  - **admin-manage-pages.tsx**:
    - Wire search and filter selects to filter pages table
    - Wire Create New Page dialog: collect form values, show success toast
    - Wire Copy slug button: copy to clipboard with toast
    - Wire row actions: Preview opens slug in new tab, Edit shows toast, Delete removes from list with toast
  - **admin-permissions.tsx**:
    - Wire permission switches to actually toggle state (for non-system roles)
    - Wire Save Changes button: show success toast
    - Wire Delete Role button: show confirmation toast
    - Wire Create Custom Role dialog: add to roles list
  - Files: [client/src/pages/admin-staff.tsx, client/src/pages/admin-staff-salary.tsx, client/src/pages/admin-manage-pages.tsx, client/src/pages/admin-permissions.tsx]
  - Acceptance: All buttons, forms, filters, exports, and actions work

### T006: Make admin-pages.tsx (content & system management) fully functional
- **Blocked By**: []
- **Details**:
  - Wire all search inputs to filter their respective tables (pages, blog, activity logs, email templates)
  - Wire Add Page button: open dialog with form, show toast on submit
  - Wire New Post button: open dialog with form, show toast
  - Wire New Template button: open dialog with form, show toast
  - Wire New Project button: open dialog with form, show toast
  - Wire Add Task button: open dialog with form, show toast
  - Wire all Export buttons: download respective data as CSV
  - Wire action buttons (View/Edit/Delete) on page rows, blog rows, email template rows: show appropriate toasts
  - Wire Save Settings and Update Keys buttons: show success toast
  - Wire activity logs filter input to filter the activity logs list
  - Files: [client/src/pages/admin-pages.tsx]
  - Acceptance: All buttons trigger toasts/dialogs/downloads

### T007: Make employer-jobs.tsx action buttons functional
- **Blocked By**: []
- **Details**:
  - Wire Edit job button: show toast "Editing job: {title}"
  - Wire Boost job button: show toast "Job boosted: {title}" and toggle isBoosted
  - Wire Share button: copy job link to clipboard with toast
  - Wire View candidates button: show toast "Viewing candidates for: {title}"
  - Files: [client/src/pages/employer-jobs.tsx]
  - Acceptance: All 4 action buttons on each job row work
