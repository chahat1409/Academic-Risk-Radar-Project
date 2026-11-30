# ACADEMIC RISK RADAR – STUDENT PERFORMANCE & EARLY WARNING SYSTEM
### INT 219: Frontend Development Academic Project

A modern, responsive, client-side academic early warning and diagnostic platform built entirely using **HTML5, CSS3, Vanilla JavaScript (ES6+), Chart.js CDN, and browser LocalStorage**.

Developed for academic evaluation, documentation, presentation, and viva voce in the **INT 219 Frontend Development** curriculum.

---

## 1. PROJECT HIGHLIGHTS & ARCHITECTURE

- **Zero Framework Overhead:** No React, Angular, Vue, Node.js, Bootstrap, or Tailwind CSS. Pure, standards-compliant HTML5, CSS3, and Vanilla JavaScript.
- **Deterministic Weighted Risk Model:** Formulates an objective Academic Performance Score using normalized weights:
  - **Attendance:** 35% weight ($0.35$)
  - **Internal Assessments:** 35% weight ($0.35$) [Normalized from out of 30]
  - **Assignment Completion:** 20% weight ($0.20$)
  - **Quizzes & Tests:** 10% weight ($0.10$) [Normalized from out of 10]
- **3-Tier Risk Classification:**
  - **Low Risk ($\ge 75\%$):** Green badge &bull; Satisfactory standing.
  - **Medium Risk ($50\% - 74.9\%$):** Amber badge &bull; Academic caution / watchlist.
  - **High Risk ($< 50\%$):** Crimson badge &bull; Critical early warning intervention.
- **Client-Side State Persistence:** Browser `localStorage` persists all student records, updates, deletions, and system telemetry across browser reloads.
- **Factory Demo Dataset:** Comes pre-seeded with 14 realistic student records covering all risk categories, with a one-click "Reset Demo Data" option.
- **Interactive Data Visualizations:** Real-time Chart.js interactive charts (Doughnut, Bar, Line, and Radar charts).
- **Comprehensive Academic Deliverables:** Complete with formal Markdown Project Report (23 sections), 40 Viva Voce Questions & Answers, and a 10-slide Presentation Guide.

---

## 2. DIRECTORY & FOLDER STRUCTURE

```
Academic-Risk-Radar/
│
├── index.html                      # Main Single Page Application (SPA) layout and semantic markup
│
├── css/
│   ├── style.css                   # Primary theme: Dark navy, royal blue, white cards, modals & components
│   └── responsive.css              # Breakpoint media queries (1200px, 992px, 768px, 480px) & @media print
│
├── js/
│   ├── app.js                      # Application orchestrator, SPA view switcher, notifications & toasts
│   ├── students.js                 # Student CRUD, validation, table rendering, filters, sorting & profile
│   ├── riskEngine.js               # Normalization, mathematical scoring formula & dynamic recommendations
│   ├── charts.js                   # Chart.js instances, destruction lifecycle & visual telemetry updates
│   ├── storage.js                  # LocalStorage CRUD, default 14 student dataset & activity logger
│   └── reports.js                  # Academic audit reports generator, window.print() & CSV export
│
├── assets/
│   └── images/                     # Graphic assets and screenshot directory
│
├── documentation/
│   ├── Project-Report.md           # Formal 23-section university academic project report
│   └── Viva-Questions.md           # 40 comprehensive viva voce questions and answers with explanations
│
├── presentation/
│   └── PPT-Content.md              # 10-slide presentation script with visual suggestions and speaker notes
│
└── README.md                       # Complete project overview, setup guide, and technical documentation
```

---

## 3. HOW TO RUN THE PROJECT IN VS CODE USING LIVE SERVER

Follow these simple steps to run the application locally:

### Prerequisites:
- [Visual Studio Code](https://code.visualstudio.com/) installed on your computer.
- A modern web browser (Google Chrome, Microsoft Edge, or Mozilla Firefox).

### Step-by-Step Instructions:
1. **Open the Project Folder in VS Code:**
   - Launch Visual Studio Code.
   - Click on **File** &rarr; **Open Folder...** (or press `Ctrl + K, Ctrl + O`).
   - Select the `Academic Risk Radar` folder.
2. **Install the Live Server Extension (if not already installed):**
   - Click on the **Extensions** icon on the left sidebar (or press `Ctrl + Shift + X`).
   - Search for **Live Server** (by *Ritwick Dey*).
   - Click **Install**.
3. **Launch the Application:**
   - Right-click on `index.html` in the file explorer.
   - Select **"Open with Live Server"** (or press `Alt + L, Alt + O`).
   - Alternatively, click the **"Go Live"** button on the bottom status bar of VS Code.
4. **Interact with the Dashboard:**
   - Your default browser will automatically open `http://127.0.0.1:5500/index.html`.
   - The application will initialize with 14 sample students, populate all charts, and display live metrics immediately!

---

## 4. DETAILED LIST OF IMPLEMENTED FEATURES

### 1. Dashboard Module (`#dashboard`)
- **4 Real-Time Summary Cards:** Total Enrolled Students, Low Risk Students, Medium Risk Students, and High Risk Students with risk percentages.
- **Secondary Metric Strip:** Displays Cohort Average Attendance, Average Internal Marks (/30), and Weighted Composite Score.
- **Doughnut Chart:** Cohort risk category breakdown (Low, Medium, High).
- **Bar Chart:** Cohort achievement mean across the 4 weighted parameters.
- **Line Chart:** Attendance and academic score trajectories across academic departments.
- **Recent Activity Feed:** Audit log of recent registrations, risk alerts, and system updates.
- **Critical Alert Banner:** Automatically flags when high-risk students require immediate advisor counseling.

### 2. Student Management Module (`#students`)
- **Add New Student:** Modal form with client-side validation and live score preview as you type.
- **Edit Student:** Update existing attendance, internal marks, assignments, or quiz scores.
- **Delete Student:** Removal with customized confirmation modal dialog.
- **Live Search:** Instant search filter across student names and registration numbers.
- **Multi-Parameter Filtering:** Filter by Department (CSE, IT, DS, ECE, ME) and Risk Category (Low, Medium, High).
- **Sorting Engine:** Sort by Name (A-Z, Z-A), Risk Score (High-Low, Low-High), Attendance (High-Low, Low-High), and Registration Number.
- **Formatted Data Table:** Responsive table with student initials avatars, attendance badges, normalized score progress bars, and action buttons.

### 3. Risk Analysis Module (`#risk-analysis`)
- **Mathematical Formula Overview Banner:** Explains the calculation model and thresholds.
- **Filter Pills:** Quick toggle between All, High Risk ($<50\%$), Medium Risk ($50-74\%$), and Low Risk ($\ge 75\%$).
- **Risk Diagnostic Cards:** Circular score gauge, parameter contribution progress bars, primary deficit indicators, and dynamic recommendations.
- **Comprehensive Profile Modal:** Detailed breakdown table showing raw score, normalized percentage, assigned weight, and points contributed, complete with an intervention action plan.

### 4. Performance Analytics Module (`#performance`)
- **Cohort Mean KPI Cards:** Internals (/30), Quizzes (/10), Attendance (%), and Assignment completion rates.
- **Departmental Comparison Bar Chart:** Grouped bar chart comparing branches across overall score, attendance, and internals.
- **Student Diagnostic Comparison Tool:** Cross-evaluates any two students side-by-side with metric cards and a 5-axis Chart.js Radar Chart.

### 5. Attendance Monitoring Module (`#attendance`)
- **Attendance Tier Chart:** Doughnut chart breaking down attendance ($<65\%$, $65-74\%$, $75-84\%$, $\ge 85\%$).
- **Statutory Regulations Guide:** Explains exam eligibility, condonation, and debarment policies.
- **Defaulters Registry:** Flags students below $75\%$ attendance, calculates the exact number of consecutive lectures needed to reach $75\%$, and includes a simulated advisor notice dispatcher.

### 6. Reports & Data Export Module (`#reports`)
- **4 Pre-Configured Audit Documents:**
  1. *Comprehensive Academic Summary*
  2. *Critical High-Risk Intervention Report*
  3. *Attendance Defaulters List*
  4. *Continuous Assessment Breakdown*
- **Print Document:** Triggers `window.print()` with `@media print` clean paper formatting.
- **CSV Data Export:** One-click export producing standard UTF-8 BOM CSV files compatible with Microsoft Excel.

### 7. About Project Module (`#about`)
- Academic course information, project objectives, mathematical model rationale, technology compliance grid, and the mandatory educational demonstration disclaimer.

---

## 5. IMPORTANT JAVASCRIPT FUNCTIONS FOR VIVA VOCE

During your viva voce examination, you can highlight these specific functions to demonstrate your mastery of JavaScript:

| Function Name | File Location | Purpose & Implementation Concept |
| :--- | :--- | :--- |
| `RiskEngine.evaluateStudent(student)` | `js/riskEngine.js` | Normalizes raw marks onto a 100-point scale, calculates the weighted composite score, assigns the risk category, and compiles dynamic recommendations based on benchmark deficits. |
| `RiskEngine.calculateAggregateStats(students)` | `js/riskEngine.js` | Uses `reduce()` to aggregate cohort sums and calculates cohort averages, percentages, and department-wise statistics. |
| `StorageService.getStudents()` | `js/storage.js` | Reads and deserializes JSON from `localStorage`; safely falls back to default sample records if data is missing or corrupted. |
| `StudentsModule.getFilteredStudents()` | `js/students.js` | Chains JavaScript array `.map()`, `.filter()`, and `.sort()` methods to implement live search, department filtering, risk tier filtering, and sorting in a single pipeline. |
| `StudentsModule.handleFormSubmit(e)` | `js/students.js` | Performs comprehensive client-side form validation, verifies boundary ranges ($0-100\%$, $0-30$, $0-10$), checks registration number uniqueness, and saves data to `localStorage`. |
| `ChartsService.destroyChart(key)` | `js/charts.js` | Manages Chart.js lifecycle by invoking `.destroy()` prior to canvas re-instantiation, preventing the "Canvas is already in use" runtime error. |
| `ReportsModule.exportToCSV()` | `js/reports.js` | Maps student records to comma-separated rows, prepends the UTF-8 BOM (`\uFEFF`), creates a `Blob`, and triggers browser file download via a programmatic anchor tag click. |
| `App.switchView(viewId)` | `js/app.js` | Implements Single Page Application (SPA) client-side routing by syncing the URL hash, toggling active DOM classes, and refreshing view-specific charts. |

---

## 6. TESTING AND QUALITY ASSURANCE RESULTS

All functional test cases were executed and passed on modern web browsers (Chrome, Edge, Firefox):

- **Data Persistence:** Student additions, edits, and deletions persist across page refreshes.
- **Live Calculations:** Form score estimates update in real time as marks are typed.
- **Input Validation:** Blocks non-alphanumeric registration numbers, duplicate IDs, and marks outside valid boundaries.
- **Data Visualizations:** All 6 Chart.js canvases render cleanly, respond to window resizing, and display accurate tooltips.
- **CSV Export:** Generated `.csv` files download immediately with formatted headers and proper UTF-8 character encoding.
- **Print Formatting:** `@media print` rules hide sidebars, buttons, and navigation chrome, producing clean paper documents.
- **Responsiveness:** Fluid adaptation verified from desktop ($1920\text{px}$) down to mobile screens ($375\text{px}$).

---

## 7. PROJECT LIMITATIONS & FUTURE SCOPE

### Current Limitations:
1. **Rule-Based Deterministic Model:** Employs fixed percentage weights rather than an adaptive machine learning model trained on historical university datasets.
2. **Client-Side Storage Isolation:** Data is stored in the browser's `localStorage` and does not synchronize across separate physical devices.
3. **Single Role Simulation:** Operates under a unified faculty/advisor view without multi-user authentication (Student vs. Teacher portals).

### Future Roadmap:
- Implementing a Node.js/Express and MongoDB backend for multi-user authentication and cloud synchronization.
- Integrating Python/FastAPI machine learning pipelines to compute statistical failure probabilities.
- Integrating Twilio or SendGrid APIs to dispatch automated SMS/email attendance warning letters to parents.

---

## 8. MANDATORY EDUCATIONAL DISCLAIMER

> **IMPORTANT NOTICE:**  
> This web application is a **rule-based academic risk prediction and early warning demonstration model** developed strictly for educational evaluation in the **INT 219 Frontend Development** course. It is **not a clinically or statistically validated institutional prediction system**. Risk categories and recommendations are derived using a deterministic weighted percentage algorithm designed to showcase client-side DOM manipulation, state persistence, data visualization, and frontend design patterns.
