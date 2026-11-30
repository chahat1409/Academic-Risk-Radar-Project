# ACADEMIC RISK RADAR – 10-SLIDE PRESENTATION CONTENT (PPT)
## Course Code: INT 219 – Frontend Development

---

### SLIDE 1: TITLE SLIDE

- **Slide Title:** Academic Risk Radar: Student Performance & Early Warning System
- **Subtitle:** An Intelligent Client-Side Academic Diagnostic & Mentoring Dashboard
- **Academic Course:** INT 219 – Frontend Development
- **Presenter Details:** Chahat Kumari (Roll No. 8) | Reg No: 12405808 | B.Tech CSE/IT
- **Academic Mentor:** [Enter Faculty Supervisor Name]
- **Session:** 2026 Academic Session

**Suggested Visual Elements:**
- Deep navy background with subtle glowing gradient accents.
- Modern radar satellite icon with circular pulse animation.
- Clean typography displaying university branding and course credentials.

**Speaker Notes:**
> "Good morning, respected faculty members and evaluators. Today, I am proud to present my INT 219 Frontend Development project titled 'Academic Risk Radar: Student Performance & Early Warning System'. In this presentation, I will walk you through the problem of student disengagement in higher education, our mathematical weighted risk calculation engine, and how this fully functional application was built entirely using semantic HTML5, modern CSS3, and Vanilla JavaScript without any backend dependencies."

---

### SLIDE 2: INTRODUCTION & BACKGROUND

- **Slide Title:** Background & Context: The Need for Proactive Academic Mentoring
- **Bullet Points:**
  - In higher education, student attrition and academic failure frequently stem from early disengagement.
  - Faculty advisors typically manage 60+ students per section, making manual tracking across attendance registers and test sheets impractical.
  - Traditional university evaluations are **reactive**—interventions occur only after semester results or debarment lists are published.
  - **Academic Risk Radar** provides a **proactive early warning system** that flags vulnerable students mid-semester when course correction is still achievable.

**Suggested Visual Elements:**
- A two-panel comparison graphic: "Reactive Traditional Model (Late Interventions)" vs. "Proactive Radar Model (Continuous Early Warnings)".
- Timeline showing semester progression: Week 1 &rarr; Mid-Term Warning &rarr; Remediated Finals.

**Speaker Notes:**
> "Every academic semester, students risk debarment or course failure because their deficits in attendance, assignments, or internal tests go unnoticed until the very end. Academic Risk Radar re-engineers this approach by introducing continuous continuous assessment analytics, allowing advisors to detect and counsel struggling students early in the term."

---

### SLIDE 3: PROBLEM STATEMENT

- **Slide Title:** Problem Statement: The Diagnostic Vacuum in Student Evaluation
- **Bullet Points:**
  - **Disparate Records:** Attendance, internal assessment marks, assignments, and quiz scores exist in siloed spreadsheets.
  - **No Unified Risk Metric:** Absence of an objective composite indicator to gauge a student's true holistic standing.
  - **Generic Remediation:** Mentors lack automated, student-specific improvement roadmaps based on identifiable root causes.
  - **Infrastructure Barrier:** Enterprise ERP analytics are cumbersome, centralized, and lack lightweight, instant offline access for classroom mentors.

**Suggested Visual Elements:**
- An infographic showing scattered icons (paper registers, isolated spreadsheets, warning emails) converging into a single consolidated radar dashboard.
- Red exclamation warning badges highlighting the risk of examination debarment ($<75\%$).

**Speaker Notes:**
> "The core issue is that educators are overwhelmed with fragmented data. An advisor might not realize a student attending 80% of classes is failing 100% of their internals, or vice versa. Our problem statement was to synthesize these disparate continuous evaluation variables into a single, reliable mathematical risk score."

---

### SLIDE 4: PROJECT OBJECTIVES

- **Slide Title:** Key Project Objectives & Design Goals
- **Bullet Points:**
  - **Single Page Architecture (SPA):** Seamless view transitions across 7 functional modules without full page reloads.
  - **Deterministic Weighted Scoring Algorithm:** Normalize and evaluate attendance, internals, coursework, and quizzes into an overall 100-point index.
  - **3-Tier Risk Categorization:** Automatically group students into Low ($\ge 75\%$), Medium ($50-74.9\%$), and High Risk ($<50\%$).
  - **Actionable Dynamic Remediation:** Generate student-specific recommendations tailored to their weakest academic parameters.
  - **Zero Backend Portability:** Leverage browser LocalStorage for real-time CRUD and state persistence, running on any standard browser.

**Suggested Visual Elements:**
- Target milestone roadmap: UI Architecture &rarr; Risk Algorithm &rarr; Data Visualizations &rarr; Local Persistence &rarr; Report Export.

**Speaker Notes:**
> "Our objectives were two-fold: First, to establish an objective, transparent mathematical scoring engine. Second, to craft a production-grade user experience demonstrating core frontend competencies—clean DOM manipulation, modular architecture, responsive design, and dynamic data visualization."

---

### SLIDE 5: TECHNOLOGIES USED & FRONTEND COMPLIANCE

- **Slide Title:** Technology Stack: Pure Vanilla Frontend Engineering
- **Bullet Points:**
  - **HTML5:** Semantic architecture (`<header>`, `<aside>`, `<main>`, `<section>`, `<table>`), accessible ARIA roles, and form validation.
  - **CSS3:** Custom properties (CSS variables for theming), CSS Grid, Flexbox, keyframe animations, and `@media print` rules.
  - **Vanilla JavaScript (ES6+):** Modular objects, arrow functions, array transformations (`map`, `filter`, `reduce`, `find`), and event listeners.
  - **Chart.js (v4.4.1 CDN):** Canvas-based visual telemetry: Doughnut, grouped bar, spline line, and radar charts.
  - **Browser LocalStorage API:** Client-side persistent JSON state management.
  - **Strict Constraint Adherence:** Zero external UI frameworks (No React, Vue, Bootstrap, or Tailwind).

**Suggested Visual Elements:**
- Hexagonal tech stack badges (HTML5, CSS3, JavaScript ES6+, Chart.js, LocalStorage).
- An alert box emphasizing: *"No external frontend or backend frameworks utilized."*

**Speaker Notes:**
> "In accordance with INT 219 course requirements, we intentionally avoided third-party frontend frameworks like React or CSS libraries like Bootstrap. Writing pure vanilla HTML5, CSS3, and modern JavaScript proves a solid foundation in the core web standards that power all modern web applications."

---

### SLIDE 6: SYSTEM MODULES & NAVIGATION

- **Slide Title:** Architectural Breakdown: Seven Comprehensive Modules
- **Bullet Points:**
  - **1. Executive Dashboard:** Real-time KPI summary cards, telemetry charts, and recent activity logs.
  - **2. Student Management:** Full CRUD operations, client-side input validation, search, filter, and multi-field sorting.
  - **3. Risk Analysis Engine:** Detailed student risk cards, parameter deficit breakdowns, and customized action plans.
  - **4. Performance Analytics:** Departmental comparative grouped bars and multi-student radar comparison.
  - **5. Attendance Monitoring:** Statutory $75\%$ compliance audit, debarment alerts, and notice dispatch simulator.
  - **6. Reports & Data Export:** One-click CSV generation with UTF-8 BOM and print-ready PDF audit documents.
  - **7. About & Educational Specs:** Technical disclosures and required academic disclaimer.

**Suggested Visual Elements:**
- Diagram depicting the sidebar navigation hierarchy branching into the 7 primary application views.

**Speaker Notes:**
> "The application is organized into seven distinct modules. The advisor can transition seamlessly from top-level cohort telemetry on the Dashboard down to individual student diagnostics in the Risk Analysis module, or print formal compliance sheets in the Reports module."

---

### SLIDE 7: ACADEMIC RISK CALCULATION ENGINE

- **Slide Title:** The Mathematical Risk Assessment Algorithm
- **Bullet Points:**
  - **Parameter Normalization:** Converts raw marks to a uniform $0 - 100\%$ scale:
    - $\text{Attendance}_{\text{norm}} = \text{Attendance}\%$
    - $\text{Internal}_{\text{norm}} = (\text{Internal Marks} / 30) \times 100$
    - $\text{Assignment}_{\text{norm}} = \text{Assignment}\%$
    - $\text{Quiz}_{\text{norm}} = (\text{Quiz Marks} / 10) \times 100$
  - **Weighted Formulation:**
    $$\text{Academic Score} = (0.35 \times \text{Att}) + (0.35 \times \text{Int}) + (0.20 \times \text{Asgn}) + (0.10 \times \text{Quiz})$$
  - **Risk Classification:**
    - **Low Risk ($\ge 75\%$):** Green Badge &bull; Good academic standing.
    - **Medium Risk ($50 - 74.9\%$):** Amber Badge &bull; Academic caution / watchlist.
    - **High Risk ($< 50\%$):** Crimson Badge &bull; Critical early warning intervention.

**Suggested Visual Elements:**
- Clean KaTeX mathematical formula callout box.
- Pie chart or stacked bar illustrating the weight distribution: 35% Attendance, 35% Internals, 20% Assignments, 10% Quizzes.
- Three colored traffic-light badges representing Low, Medium, and High risk.

**Speaker Notes:**
> "Here is the core engine of our application. We normalize all inputs—such as internal marks scored out of 30 and quiz marks out of 10—into percentages, then apply institutional weights: 35% for attendance, 35% for internal assessments, 20% for continuous assignments, and 10% for quizzes. Any student falling below 50% triggers a High-Risk status with immediate remediation actions."

---

### SLIDE 8: SCREENSHOTS & IMPLEMENTATION HIGHLIGHTS

- **Slide Title:** Live Implementation & UI Showcase
- **Bullet Points:**
  - **Modern SaaS Aesthetics:** Professional dark navy and royal blue accents with clean, rounded white cards.
  - **Dynamic Form Score Preview:** The modal calculates the prospective academic score in real time as the user types marks.
  - **Interactive Visualizations:** Interactive Chart.js charts that dynamically update when students are added, edited, or deleted.
  - **Interactive Radar Comparison:** Side-by-side evaluation of any two students across all evaluation dimensions.
  - **Form Validation:** Real-time client-side boundary checking ($0-100\%$, $0-30$, unique registration numbers).

**Suggested Visual Elements:**
- A 4-panel collage of actual application screenshots:
  1. Main Dashboard with Doughnut and Line charts.
  2. Student Management Table with status badges.
  3. Student Profile Modal with calculation breakdown.
  4. Radar Comparison Chart between Student A and Student B.

**Speaker Notes:**
> "These screenshots showcase the live interface. We prioritized modern SaaS design principles—generous whitespace, soft elevation shadows, crisp typography, and responsive cards. Notice that when entering student marks into the modal form, the estimated score and risk category update in real time before the record is even saved."

---

### SLIDE 9: RESULTS, TESTING & FUTURE ENHANCEMENTS

- **Slide Title:** Validation, Results & Roadmap
- **Bullet Points:**
  - **Testing Validation:** Verified through 12 functional test cases covering edge-case validation, duplicate handling, and state persistence.
  - **Cross-Browser Compatibility:** Tested and verified on Google Chrome, Microsoft Edge, and Mozilla Firefox.
  - **Identified Limitations:** Single-client storage (`localStorage`) and rule-based deterministic scoring.
  - **Future Roadmap:**
    - Full-stack integration with Node.js/Express and MongoDB for multi-device sync.
    - Machine Learning failure probability models trained on historical student outcomes.
    - Automated email/SMS notice dispatching via Twilio/SendGrid to parents.

**Suggested Visual Elements:**
- A test result badge: *"12/12 Functional Tests Passed (100%)"*.
- Future architecture diagram showing frontend connecting to a cloud REST API.

**Speaker Notes:**
> "During testing, the application performed reliably across desktop and mobile form factors. We validated that refreshing the browser preserves all student records, and resetting demo data restores our 14 factory sample students. Looking ahead, this frontend is ready to plug into a full-stack REST API and machine learning classification pipeline."

---

### SLIDE 10: CONCLUSION & VIVA DEFENSE

- **Slide Title:** Conclusion & Summary
- **Bullet Points:**
  - Academic Risk Radar bridges the gap between raw continuous evaluation data and proactive academic counseling.
  - Demonstrates comprehensive mastery of HTML5, CSS3, Vanilla JavaScript (ES6+), Chart.js, and browser LocalStorage.
  - Runs frictionlessly directly in Visual Studio Code via the Live Server extension without server setup.
  - **Educational Disclaimer:** *Developed as a rule-based demonstration model for INT 219 evaluation.*
  - **Thank you! Questions and discussions are welcome.**

**Suggested Visual Elements:**
- Contact info / Student details placeholder.
- Icons of live server, browser, and project logo.
- Bold "Thank You – Questions & Answers" header.

**Speaker Notes:**
> "In conclusion, Academic Risk Radar demonstrates how modern, framework-free frontend web technologies can deliver an intuitive, high-impact solution to a critical academic challenge. Thank you for your time and consideration. I am now ready to take your questions for the viva voce examination."
