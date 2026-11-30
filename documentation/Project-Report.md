# ACADEMIC RISK RADAR – STUDENT PERFORMANCE & EARLY WARNING SYSTEM
## INT 219 Frontend Development Academic Project Report

---

### 1. COVER PAGE

```
================================================================================
                    PROJECT REPORT ON
                  ACADEMIC RISK RADAR:
     STUDENT PERFORMANCE & EARLY WARNING SYSTEM

               Course Code: INT 219
               Course Title: Frontend Development
================================================================================

Submitted in partial fulfillment of the requirements for the award of the degree of
                      BACHELOR OF TECHNOLOGY
                                IN
                 COMPUTER SCIENCE AND ENGINEERING / IT

Submitted By:
  Student Name: Chahat Kumari
  Registration Number: 12405808
  Roll Number: 8

Under the Guidance of:
  Faculty Supervisor: [Enter Faculty / Course Instructor Name]
  Department: Department of Computer Science & Engineering
  Institution: [Enter Institution / University Name]
  Academic Term: 2026 Academic Session
================================================================================
```

---

### 2. CERTIFICATE PLACEHOLDER

```
================================================================================
                           CERTIFICATE OF ORIGINALITY
================================================================================

This is to certify that the project entitled "ACADEMIC RISK RADAR – STUDENT PERFORMANCE
& EARLY WARNING SYSTEM", submitted by Chahat Kumari (Registration No: 12405808, Roll No: 8)
in partial fulfillment of the academic requirements for the course INT 219: Frontend
Development, is a bonafide record of independent work carried out under my supervision
and guidance during the academic semester.

The design, implementation, and documentation presented in this report represent the
original efforts of the student and have not been submitted elsewhere for the award of
any degree or diploma.


_____________________________                  _____________________________
[Faculty Supervisor Signature]                  [Head of Department Signature]
Faculty Supervisor, INT 219                     Department of Computer Science & Engg
Date: _______________________                  Date: _______________________
================================================================================
```

---

### 3. DECLARATION

I hereby declare that the project titled **"ACADEMIC RISK RADAR – STUDENT PERFORMANCE & EARLY WARNING SYSTEM"** submitted for the evaluation of the course **INT 219: Frontend Development** is an authentic and original piece of work accomplished by me.

I have strictly adhered to standard academic integrity principles. All external libraries, CDNs (Chart.js, Font Awesome, Google Fonts), and reference documentation utilized during the development of this project have been duly acknowledged and cited.

**Student Name:** Chahat Kumari  
**Registration Number:** 12405808  
**Roll Number:** 8  
**Date:** November 22, 2026  
**Place:** [Enter University Campus / City]  

---

### 4. ACKNOWLEDGEMENT

I express my deepest gratitude to my course instructor and mentor, **[Faculty Instructor Name]**, for their invaluable guidance, constructive criticism, and encouragement throughout the ideation, design, and implementation stages of this academic project. Their insights into frontend architectures, standards-compliant DOM manipulation, and responsive web design were instrumental in bringing this project to fruition.

I also extend my sincere thanks to the Department of Computer Science & Engineering for providing the laboratory infrastructure and resources required to develop, test, and validate this application. Finally, I thank my peers and family for their continuous support and feedback during the development lifecycle.

---

### 5. ABSTRACT

In contemporary higher education, early detection of academic disengagement is critical to preventing course failure, semester drops, and examination debarment. Traditional academic monitoring approaches are often reactive, evaluating student standing only after mid-term examinations or semester-end results are published.

**Academic Risk Radar** is a responsive, client-side web application designed as an early warning diagnostic platform for educators, academic advisors, and students. Developed strictly using **HTML5, CSS3, Vanilla JavaScript (ES6+), Chart.js CDN, and browser LocalStorage**, the application computes a real-time **Academic Performance Score** using a deterministic weighted percentage scoring model:
- **Classroom & Lab Attendance:** 35% weight
- **Internal Assessments (Continuous Evaluation out of 30):** 35% weight
- **Coursework & Assignment Completion:** 20% weight
- **Quizzes & Flash Tests (out of 10):** 10% weight

Based on the composite score, students are classified into three risk tiers: **Low Risk ($\ge 75\%$)**, **Medium Risk ($50\% - 74.9\%$)**, and **High Risk ($< 50\%$)**. The system generates dynamic, actionable remediation strategies (e.g., remedial classes, assignment submission plans, tutoring sessions), provides interactive data visualizations (doughnut, bar, line, and radar charts), tracks statutory attendance thresholds ($< 75\%$), and enables PDF printing and CSV data export without requiring any backend servers or external databases.

---

### 6. INTRODUCTION

The rapid expansion of higher education enrollments has amplified the challenge of personalized student mentoring. Faculty advisors typically oversee cohorts of 60 to 100 students across multiple course modules. Identifying individual students who require timely intervention based on scattered attendance sheets, assignment submissions, and internal test marks is an arduous and error-prone task when performed manually.

**Academic Risk Radar** provides an integrated, intuitive, and modern SaaS-style dashboard that consolidates continuous evaluation indicators into actionable diagnostic intelligence. By operating directly in the browser using the browser's native **LocalStorage API**, the system eliminates setup barriers such as database provisioning, backend deployment, or network dependencies, making it an ideal client-side demonstration platform.

---

### 7. PROBLEM STATEMENT

Conventional institutional monitoring frameworks suffer from the following fundamental flaws:
1. **Delayed Identification:** Deficits in student engagement are often recognized only after formal examination results are announced, leaving insufficient time for academic recovery.
2. **Fragmented Metrics:** Attendance records, internal test marks, and continuous assignment completion are maintained in disparate spreadsheets or paper registers without a unified risk index.
3. **Lack of Actionable Feedback:** Even when students are identified as underperforming, qualitative remediation instructions are rarely generated automatically.
4. **Complex Infrastructure Overkill:** Many enterprise learning analytics platforms require complex database servers, user authentication backends, and cloud hosting, making them inaccessible for lightweight classroom monitoring.

**Academic Risk Radar** resolves these issues by delivering a lightweight, zero-backend, client-side early warning radar with real-time multi-parameter weighted scoring.

---

### 8. OBJECTIVES

The primary objectives of this project are:
- To design a clean, responsive, and accessible Single Page Application (SPA) dashboard using semantic **HTML5** and modern **CSS3**.
- To implement an academic risk assessment algorithm in **Vanilla JavaScript** that normalizes disparate evaluation metrics and calculates a weighted composite score.
- To categorize students dynamically into **Low, Medium, and High Risk** bands and formulate customized improvement recommendations based on identified parameter deficits.
- To visualize cohort distribution, departmental trajectories, and student comparisons using **Chart.js CDN**.
- To monitor statutory attendance compliance with clear debarment warning indicators for students with attendance below 75%.
- To provide robust local data persistence via the **LocalStorage API**, including record creation, editing, deletion, and factory demo data restoration.
- To implement institutional report generation with printable layouts (`window.print()`) and downloadable CSV spreadsheets.

---

### 9. EXISTING SYSTEM

In many universities, the existing performance evaluation process operates as follows:
- Attendance is recorded in physical registers or uploaded weekly to an ERP portal.
- Internal test marks are recorded on departmental spreadsheets.
- Coursework and quiz marks are maintained independently by individual subject teachers.
- Faculty mentors review student performance manually at the end of the semester.

**Shortcomings of the Existing System:**
- **No Early Warning:** Faculty advisors only notice attendance shortages or internal failures when final exam admit cards are generated.
- **High Administrative Burden:** Advisors must cross-reference multiple sheets to evaluate a single student.
- **Absence of Student Diagnostics:** Students do not receive a consolidated breakdown of how individual continuous evaluation metrics impact their passing status.
- **Zero Portability:** Requires access to central ERP portals that may have complex login workflows or downtime.

---

### 10. PROPOSED SYSTEM

The proposed **Academic Risk Radar** introduces a streamlined, client-side analytics pipeline:
- **Centralized Dashboard:** Real-time visibility into total cohort size, risk distribution, average attendance, and average internal assessment scores.
- **Weighted Multi-Factor Formula:** Objective mathematical model balancing attendance, internal examinations, assignment completion, and quizzes.
- **Instant Client-Side Feedback:** Dynamic calculations run instantaneously as form inputs are updated, providing immediate visual previews.
- **Attendance Monitoring:** Dedicated tracking of statutory attendance deficits with calculations of exact lectures needed to regain eligibility ($75\%$).
- **Multi-Student Comparison Tool:** Cross-comparison of any two students using side-by-side metric tables and an interactive radar chart.
- **Instant Data Portability:** Comprehensive CSV export with UTF-8 BOM encoding for seamless Excel opening and print-ready formal PDF sheets.

---

### 11. TECHNOLOGIES USED

| Technology / Library | Purpose & Implementation Scope |
| :--- | :--- |
| **HTML5** | Semantic structure (`<header>`, `<aside>`, `<main>`, `<section>`, `<table>`, `<dialog>`), accessibility attributes (`aria-label`, `role`), and modern form controls with native type validation. |
| **CSS3** | Layout design using CSS Flexbox and CSS Grid, custom properties (CSS variables for theming), CSS keyframe animations, card elevation shadows, and `@media print` print stylesheets. |
| **Vanilla JavaScript (ES6+)** | Core algorithmic engine, state management, DOM event listeners, array transformations (`map`, `filter`, `reduce`, `find`), object manipulation, and client-side form validation. |
| **Chart.js (v4.4.1 CDN)** | Interactive canvas-based data visualizations: Doughnut charts, Bar charts, Spline line charts, and Radar comparison charts. |
| **Browser LocalStorage** | Persistent key-value browser storage for student records and audit activity feeds across page reloads and browser sessions. |
| **Font Awesome 6 CDN** | Modern iconography for UI navigation, parameter markers, status indicators, and alerts. |
| **Google Fonts (Inter & Outfit)** | High-legibility modern sans-serif typography engineered for data-dense analytical dashboards. |

---

### 12. SYSTEM ARCHITECTURE

The application is structured following a modular Single Page Application (SPA) architecture in pure vanilla technologies:

```
+-------------------------------------------------------------------------+
|                        BROWSER RUNTIME (CLIENT)                        |
|                                                                         |
|  +-------------------------------------------------------------------+  |
|  |                           INDEX.HTML                              |  |
|  |  +---------------------+  +------------------------------------+  |  |
|  |  |  Sidebar Navigation |  |            Top Navigation          |  |  |
|  |  +---------------------+  +------------------------------------+  |  |
|  |  |  Active Section Views (SPA Routing via Hash / DOM Classes) |  |  |
|  |  |  [Dashboard | Students | Risk | Analytics | Attendance ...]  |  |  |
|  |  +-------------------------------------------------------------+  |  |
|  +-------------------------------------------------------------------+  |
|                                  |                                      |
|  +-------------------------------+-----------------------------------+  |
|  |                    JAVASCRIPT LOGIC MODULES                       |  |
|  |                                                                   |  |
|  |   [app.js]           - Orchestration, navigation, modals, toasts  |  |
|  |   [storage.js]       - LocalStorage CRUD, demo data & audit logs  |  |
|  |   [riskEngine.js]    - Normalization, weighting, recommendations  |  |
|  |   [students.js]      - Table rendering, search, filters, forms    |  |
|  |   [charts.js]        - Chart.js instances, canvas rendering       |  |
|  |   [reports.js]       - Audit reports, print sheets, CSV exporter  |  |
|  +-------------------------------------------------------------------+  |
|                                  |                                      |
|  +-------------------------------+-----------------------------------+  |
|  |                        PERSISTENCE LAYER                          |  |
|  |                                                                   |  |
|  |   window.localStorage:                                            |  |
|  |   ├── 'academic_risk_radar_students_v1'   [JSON Student Array]   |  |
|  |   └── 'academic_risk_radar_activities_v1' [JSON Activity Logs]   |  |
|  +-------------------------------------------------------------------+  |
+-------------------------------------------------------------------------+
```

---

### 13. MODULE DESCRIPTION

1. **Dashboard Module (`#view-dashboard`):**  
   Presents top-level institutional key performance indicators (Total Students, Low Risk, Medium Risk, High Risk, Average Attendance, and Average Internals). Houses three dynamic charts and a real-time activity feed.
2. **Student Management Module (`#view-students`):**  
   Provides complete CRUD operations. Includes client-side input validation, real-time live score estimation inside the modal, searching by name or registration number, department filtering, risk tier filtering, and multi-field sorting.
3. **Risk Analysis Module (`#view-risk-analysis`):**  
   Visualizes the cohort as individual risk diagnostic cards. Each card displays a circular risk gauge, parameter contribution progress bars, identified deficit factors, dynamic recommendations, and an action button to open a detailed modal breakdown.
4. **Performance Analytics Module (`#view-performance`):**  
   Aggregates continuous assessment metrics by department in a grouped comparative bar chart. Features an interactive Student Comparison Tool allowing side-by-side radar and table analysis of any two students.
5. **Attendance Monitoring Module (`#view-attendance`):**  
   Focuses on statutory compliance ($75\%$ minimum). Classifies students into Safe, Warning ($65\% - 74.9\%$), and Debarred ($< 65\%$). Calculates the exact number of consecutive lectures needed to cross $75\%$ and includes an advisor notice dispatch simulator.
6. **Reports & Exports Module (`#view-reports`):**  
   Generates four distinct academic audit documents (Comprehensive Summary, Critical High-Risk Intervention, Attendance Defaulters, and Continuous Assessment Breakdown) ready for printing via `window.print()` or exporting to CSV.
7. **About Project Module (`#view-about`):**  
   Details the academic scope, mathematical scoring formulas, technology stack, and contains the required educational disclaimer.

---

### 14. RISK CALCULATION ALGORITHM

The core of the system is a deterministic, rule-based mathematical algorithm that normalizes all evaluation inputs onto a uniform $0 - 100\%$ scale and applies institutional weights:

#### Normalization Equations:
1. **Attendance:**  
   $$\text{Attendance}_{\text{norm}} = \text{Attendance Percentage} \quad (0 \le x \le 100)$$
2. **Internal Assessment (out of 30):**  
   $$\text{Internal}_{\text{norm}} = \left(\frac{\text{Internal Marks}}{30}\right) \times 100$$
3. **Assignment Completion:**  
   $$\text{Assignment}_{\text{norm}} = \text{Assignment Percentage} \quad (0 \le x \le 100)$$
4. **Quiz Marks (out of 10):**  
   $$\text{Quiz}_{\text{norm}} = \left(\frac{\text{Quiz Marks}}{10}\right) \times 100$$

#### Composite Academic Performance Score Equation:
$$\text{Academic Performance Score} = (\text{Attendance}_{\text{norm}} \times 0.35) + (\text{Internal}_{\text{norm}} \times 0.35) + (\text{Assignment}_{\text{norm}} \times 0.20) + (\text{Quiz}_{\text{norm}} \times 0.10)$$

#### Classification Criteria:
- **Low Risk (Safe):**  
  $$\text{Score} \ge 75.0\%$$
- **Medium Risk (Watchlist / Academic Caution):**  
  $$50.0\% \le \text{Score} < 75.0\%$$
- **High Risk (Critical Early Warning):**  
  $$\text{Score} < 50.0\%$$

#### Dynamic Recommendation Logic:
- If $\text{Attendance} < 75\% \implies$ "Attendance is below statutory 75% threshold. Mandatory regular attendance in scheduled lectures and labs to avoid exam debarment."
- If $\text{Internal}_{\text{norm}} < 50\% \implies$ "Internal marks below 50%. Schedule 1-on-1 faculty tutoring, attend remedial office hours, and solve past question papers."
- If $\text{Assignment}_{\text{norm}} < 70\% \implies$ "Assignment submission rate is low. Submit pending coursework and lab journals prior to grading deadlines."
- If $\text{Quiz}_{\text{norm}} < 60\% \implies$ "Quiz average is sub-par. Implement weekly chapter revisions and self-assessment flash tests."
- If $\text{Score} \ge 75\% \implies$ "Maintain trajectory; encourage participation in advanced honors projects and peer tutoring."

---

### 15. FLOWCHART

```
                      +-----------------------------+
                      |       Start Application     |
                      +-----------------------------+
                                     |
                                     v
                      +-----------------------------+
                      |   Initialize LocalStorage   |
                      |  (Load or seed 14 records)  |
                      +-----------------------------+
                                     |
                                     v
                      +-----------------------------+
                      |  Extract Student Parameters |
                      | (Att, Internals, Asgn, Quiz)|
                      +-----------------------------+
                                     |
                                     v
                      +-----------------------------+
                      |  Normalize Metrics to 0-100%|
                      +-----------------------------+
                                     |
                                     v
                      +-----------------------------+
                      |   Compute Weighted Score:   |
                      | (0.35*Att + 0.35*Int +      |
                      |  0.20*Asgn + 0.10*Quiz)     |
                      +-----------------------------+
                                     |
                                     v
                      +-----------------------------+
                      |   Classify Risk Category    |
                      +-----------------------------+
                        /            |            \
                       /             |             \
                      v              v              v
               Score >= 75%   50% <= Score < 75%  Score < 50%
               [Low Risk]      [Medium Risk]      [High Risk]
                      \              |              /
                       \             |             /
                        v            v            v
                      +-----------------------------+
                      | Generate Parameter Deficits |
                      |   & Dynamic Action Plans    |
                      +-----------------------------+
                                     |
                                     v
                      +-----------------------------+
                      | Render UI Tables, Cards,    |
                      |  and Update Chart.js Views  |
                      +-----------------------------+
                                     |
                                     v
                      +-----------------------------+
                      |      End / Await Event      |
                      +-----------------------------+
```

---

### 16. DATA FLOW EXPLANATION

1. **User Action / Input:** The user adds or modifies a student record via the modal form or selects a filter option.
2. **Form Validation:** `StudentsModule.handleFormSubmit()` verifies that all values satisfy boundary constraints (non-empty name, alphanumeric reg number, attendance $0-100\%$, internals $0-30$, assignments $0-100\%$, quiz $0-10$).
3. **Storage Pipeline:** Data is serialized into a JSON string and persisted via `StorageService.saveStudents()` into the key `'academic_risk_radar_students_v1'`.
4. **Algorithm Execution:** `RiskEngine.evaluateStudent()` takes each student object, normalizes parameters, computes weighted contributions, determines the risk category, and compiles recommendations.
5. **DOM Synchronization:** `App.refreshAllViews()` triggers synchronous updates across summary KPI cards, data tables, risk grids, attendance defaulters, and reports.
6. **Chart Re-rendering:** `ChartsService.updateAll()` recalculates aggregate datasets and instructs Chart.js to re-render the doughnut, bar, line, and radar canvases.
7. **Telemetry / Activity Logging:** An activity record is pushed into `'academic_risk_radar_activities_v1'` and displayed in the notifications dropdown and recent activities feed.

---

### 17. IMPLEMENTATION DETAILS

- **Clean File Separation:**
  - `index.html`: Contains all semantic markup and modal dialogs.
  - `css/style.css`: Contains CSS variables, modern SaaS layout rules, card components, and animations.
  - `css/responsive.css`: Implements media query breakpoints ($1200\text{px}$, $992\text{px}$, $768\text{px}$, $480\text{px}$) and print rules.
  - `js/storage.js`: Encapsulates `localStorage` reads, writes, and initial mock data.
  - `js/riskEngine.js`: Encapsulates the mathematical model and recommendations engine.
  - `js/students.js`: Handles table rendering, filtering, sorting, and modal interactions.
  - `js/charts.js`: Manages Chart.js canvas instances and lifecycle destruction/updates.
  - `js/reports.js`: Generates audit reports, handles printing, and produces standard CSV files.
  - `js/app.js`: Coordinates navigation, global search, activity alerts, and event wiring.

---

### 18. SCREENSHOTS PLACEHOLDER

```
+-----------------------------------------------------------------------------------+
| [SCREENSHOT 1: DASHBOARD OVERVIEW]                                                |
| Visual: Top navigation bar, 4 summary cards (Total Students, Low Risk, Medium     |
| Risk, High Risk), secondary metric strip, Doughnut Risk Breakdown, and Line Chart.|
+-----------------------------------------------------------------------------------+

+-----------------------------------------------------------------------------------+
| [SCREENSHOT 2: STUDENT MANAGEMENT MODULE]                                         |
| Visual: Filter toolbar (Search, Department, Risk Category, Sort dropdown), modern |
| data table with avatars, attendance badges, and action buttons.                   |
+-----------------------------------------------------------------------------------+

+-----------------------------------------------------------------------------------+
| [SCREENSHOT 3: ADD/EDIT STUDENT MODAL WITH LIVE CALCULATION]                      |
| Visual: Professional modal dialog displaying live Academic Score preview and      |
| validation feedback errors.                                                       |
+-----------------------------------------------------------------------------------+

+-----------------------------------------------------------------------------------+
| [SCREENSHOT 4: DETAILED STUDENT RISK PROFILE & WEIGHTED COMPUTATION]              |
| Visual: Comprehensive modal displaying mathematical formula breakdown table,      |
| analytical diagnosis, and prescribed remediation checklist.                       |
+-----------------------------------------------------------------------------------+

+-----------------------------------------------------------------------------------+
| [SCREENSHOT 5: ATTENDANCE MONITORING & DEFAULTERS TRACKER]                        |
| Visual: Compliance tier doughnut chart, statutory exam regulations guide, and     |
| defaulters table showing required lectures to reach 75%.                          |
+-----------------------------------------------------------------------------------+

+-----------------------------------------------------------------------------------+
| [SCREENSHOT 6: PERFORMANCE ANALYTICS & STUDENT COMPARISON TOOL]                   |
| Visual: Departmental comparative bar chart and side-by-side radar comparison      |
| between two selected students.                                                    |
+-----------------------------------------------------------------------------------+

+-----------------------------------------------------------------------------------+
| [SCREENSHOT 7: FORMAL ACADEMIC AUDIT REPORT PREVIEW]                              |
| Visual: Formal print-ready paper document layout with institutional header,       |
| executive KPIs, and faculty signature blocks.                                     |
+-----------------------------------------------------------------------------------+
```

---

### 19. TESTING AND RESULTS

Comprehensive manual and functional test cases were executed across modern browsers (Google Chrome, Microsoft Edge, Mozilla Firefox):

| Test Case ID | Test Scenario / Input | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Initial app launch with empty LocalStorage | Default 14 realistic sample records loaded; dashboard charts populated | Records loaded and charts rendered immediately | **PASS** |
| **TC-02** | Add student with valid parameters | New student added to registry; score computed; activity logged; UI updated | Student appears with correct risk badge and score | **PASS** |
| **TC-03** | Add student with invalid attendance ($> 100\%$) | Form submission blocked; inline error message displayed | Form blocked; red invalid border & text displayed | **PASS** |
| **TC-04** | Add student with duplicate registration number | Validation error flags duplicate registration number | Submission rejected with duplicate warning | **PASS** |
| **TC-05** | Edit student internal marks from 8 to 28 | Student composite score increases; risk category updates from High to Low | Real-time score re-calculated; risk badge changes | **PASS** |
| **TC-06** | Delete student record | Record removed from LocalStorage; charts and summary count decrement | Record deleted; toast notification displayed | **PASS** |
| **TC-07** | Search student by partial name ("Aarav") | Table filters instantaneously to matching student row | Matching row rendered; non-matching rows hidden | **PASS** |
| **TC-08** | Filter students by High Risk category | Only students with score $< 50\%$ displayed in table | Table displays exactly 4 High Risk students | **PASS** |
| **TC-09** | Test Student Comparison Tool | Dropdowns select Student A and Student B; radar chart renders comparative polygon | Side-by-side cards and radar chart rendered cleanly | **PASS** |
| **TC-10** | Export records to CSV | Browser downloads standard `.csv` file with headers and student data | File downloaded with UTF-8 BOM; opened in Excel | **PASS** |
| **TC-11** | Trigger `window.print()` on report | Navigation bars and buttons hidden; clean paper document generated | Clean print preview displayed without UI chrome | **PASS** |
| **TC-12** | Mobile responsive test ($375\text{px}$ width) | Sidebar collapses off-canvas; hamburger button activates menu; layout stacks | Full mobile responsiveness verified | **PASS** |

---

### 20. LIMITATIONS

While fully functional and robust for educational evaluation, the project possesses specific intentional design boundaries:
1. **Rule-Based Deterministic Model:** The risk assessment algorithm is rule-based and does not employ statistical regression or machine learning models trained on longitudinal university datasets.
2. **Client-Side Storage Isolation:** Student data is stored in the client's browser `localStorage`. Records do not synchronize automatically across different physical computers or separate browser profiles.
3. **Absence of Server Authentication:** The application simulates a faculty/coordinator role without requiring a secure backend login token or multi-user role permissions (e.g., student vs. teacher views).
4. **Fixed Weighting Ratios:** The percentage weights (35% Attendance, 35% Internals, 20% Assignments, 10% Quizzes) are hardcoded into the algorithm configuration rather than customizable via an administrative settings panel.

---

### 21. FUTURE SCOPE

Potential future enhancements to extend this project beyond academic coursework include:
1. **Backend Integration:** Implementing a lightweight Node.js/Express or Python/FastAPI backend with a PostgreSQL or MongoDB database for cross-device cloud synchronization.
2. **Role-Based Access Control (RBAC):** Providing separate portals for Students (view personal performance and improvement roadmap) and Faculty (edit marks, issue warnings, export reports).
3. **Predictive Machine Learning:** Training classification models (e.g., Random Forest or Logistic Regression) on historical university outcomes to calculate failure probabilities with confidence intervals.
4. **Automated Notification Gateway:** Integrating email or SMS APIs (e.g., SendGrid, Twilio) to dispatch automated statutory attendance warning letters directly to parents and students.
5. **Configurable Weighting Schemes:** Developing an administrative configuration panel where faculty can alter parameter weights per course syllabus (e.g., lab courses vs. theory courses).

---

### 22. CONCLUSION

The **Academic Risk Radar** project successfully demonstrates the comprehensive implementation of core frontend web technologies—**HTML5, CSS3, and Vanilla JavaScript (ES6+)**—in solving a tangible academic problem. By harmonizing continuous evaluation parameters into a unified, weighted early warning index, the application enables proactive academic counseling before semester-end examinations.

The application adheres strictly to the constraints of the INT 219 Frontend Development curriculum by eschewing heavy frameworks (React, Angular, Vue, Bootstrap, Tailwind) in favor of high-performance vanilla code, modular architecture, responsive design, Chart.js visual analytics, and browser LocalStorage state management.

---

### 23. REFERENCES

1. **MDN Web Docs (Mozilla Developer Network):**
   - *HTML5 Semantic Elements:* https://developer.mozilla.org/en-US/docs/Glossary/Semantics
   - *CSS Flexible Box Layout:* https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout
   - *CSS Grid Layout:* https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
   - *Window.localStorage API:* https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
   - *JavaScript ES6 Features & Array Methods:* https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
2. **Chart.js Documentation:**
   - *Chart.js v4.4 Configuration & Lifecycle:* https://www.chartjs.org/docs/latest/
3. **W3C Web Content Accessibility Guidelines (WCAG) 2.1:**
   - *Accessible Rich Internet Applications (WAI-ARIA) Overview:* https://www.w3.org/WAI/standards-guidelines/aria/
4. **Font Awesome 6 Documentation:**
   - *Font Awesome Icons & Vector Symbols:* https://fontawesome.com/docs
5. **Course Reference Material:**
   - *INT 219: Frontend Development Lecture Notes, Laboratory Guidelines, and Course Syllabus.*
