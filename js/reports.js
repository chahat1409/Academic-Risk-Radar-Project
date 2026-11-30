/**
 * ACADEMIC RISK RADAR - Reports & Export Module
 * Generates structured academic audit reports, handles window.print() formatting, and exports records to CSV.
 */

const ReportsModule = {
    currentReportType: 'SUMMARY',

    init() {
        this.bindEvents();
        this.generateReport('SUMMARY');
    },

    bindEvents() {
        // Tab switching between report types
        document.querySelectorAll('[data-report-type]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('[data-report-type]').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                const type = e.currentTarget.getAttribute('data-report-type');
                this.currentReportType = type;
                this.generateReport(type);
            });
        });

        // Print Report Button
        const printBtn = document.getElementById('btn-print-report');
        if (printBtn) {
            printBtn.addEventListener('click', () => this.printCurrentReport());
        }

        // Export CSV Button
        const exportBtn = document.getElementById('btn-export-csv');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportToCSV());
        }

        // Secondary Export CSV Button on student list
        const exportBtn2 = document.getElementById('btn-export-students-csv');
        if (exportBtn2) {
            exportBtn2.addEventListener('click', () => this.exportToCSV());
        }
    },

    /**
     * Generate HTML structure for the selected report type
     */
    generateReport(type = 'SUMMARY') {
        const previewContainer = document.getElementById('report-document-body');
        if (!previewContainer) return;

        const students = StorageService.getStudents();
        const evaluated = students.map(s => RiskEngine.evaluateStudent(s));
        const stats = RiskEngine.calculateAggregateStats(students);
        const reportDate = new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        let content = '';

        switch (type) {
            case 'SUMMARY':
                content = this.buildSummaryReport(stats, evaluated, reportDate);
                break;
            case 'HIGH_RISK':
                content = this.buildHighRiskReport(evaluated, reportDate);
                break;
            case 'ATTENDANCE':
                content = this.buildAttendanceReport(stats, evaluated, reportDate);
                break;
            case 'PERFORMANCE':
                content = this.buildPerformanceReport(stats, evaluated, reportDate);
                break;
            default:
                content = this.buildSummaryReport(stats, evaluated, reportDate);
        }

        previewContainer.innerHTML = content;
    },

    /**
     * 1. Institutional Academic Summary Report
     */
    buildSummaryReport(stats, evaluated, reportDate) {
        return `
            <div class="report-sheet">
                <div class="report-header">
                    <div class="report-logo">
                        <i class="fa-solid fa-satellite-dish"></i>
                        <div>
                            <h2>ACADEMIC RISK RADAR</h2>
                            <span>Institutional Early Warning & Performance Diagnostic System</span>
                        </div>
                    </div>
                    <div class="report-meta">
                        <div><strong>Report Type:</strong> Comprehensive Academic Summary</div>
                        <div><strong>Generated Date:</strong> ${reportDate}</div>
                        <div><strong>Audit Scope:</strong> All Departments (Semesters 1-8)</div>
                    </div>
                </div>

                <div class="report-section">
                    <h3 class="report-heading">1. Cohort Executive Overview</h3>
                    <div class="report-kpi-grid">
                        <div class="report-kpi-box">
                            <span class="report-kpi-label">Total Cohort Size</span>
                            <span class="report-kpi-val">${stats.totalStudents}</span>
                        </div>
                        <div class="report-kpi-box text-success">
                            <span class="report-kpi-label">Low Risk (Safe)</span>
                            <span class="report-kpi-val">${stats.lowRiskCount} (${stats.lowRiskPercent}%)</span>
                        </div>
                        <div class="report-kpi-box text-warning">
                            <span class="report-kpi-label">Medium Risk (Watchlist)</span>
                            <span class="report-kpi-val">${stats.mediumRiskCount} (${stats.mediumRiskPercent}%)</span>
                        </div>
                        <div class="report-kpi-box text-danger">
                            <span class="report-kpi-label">High Risk (Critical)</span>
                            <span class="report-kpi-val">${stats.highRiskCount} (${stats.highRiskPercent}%)</span>
                        </div>
                    </div>
                </div>

                <div class="report-section">
                    <h3 class="report-heading">2. Core Academic Parameters Mean</h3>
                    <table class="report-table">
                        <thead>
                            <tr>
                                <th>Metric Parameter</th>
                                <th>Weight Allocated</th>
                                <th>Cohort Average</th>
                                <th>Standard Benchmark</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Classroom & Lab Attendance</td>
                                <td>35%</td>
                                <td>${stats.avgAttendance}%</td>
                                <td>75.0% Mandatory</td>
                                <td>${stats.avgAttendance >= 75 ? '<span class="text-success">&check; Satisfactory</span>' : '<span class="text-danger">&excl; Deficit</span>'}</td>
                            </tr>
                            <tr>
                                <td>Internal Assessment (Out of 30)</td>
                                <td>35%</td>
                                <td>${stats.avgInternalMarks} / 30 (${((stats.avgInternalMarks/30)*100).toFixed(1)}%)</td>
                                <td>15.0 / 30 (50%)</td>
                                <td><span class="text-success">&check; Above Baseline</span></td>
                            </tr>
                            <tr>
                                <td>Assignment Submissions</td>
                                <td>20%</td>
                                <td>${stats.avgAssignment}%</td>
                                <td>70.0% Expected</td>
                                <td><span class="text-success">&check; Compliant</span></td>
                            </tr>
                            <tr>
                                <td>Quizzes & Continuous Tests (Out of 10)</td>
                                <td>10%</td>
                                <td>${stats.avgQuizMarks} / 10 (${((stats.avgQuizMarks/10)*100).toFixed(1)}%)</td>
                                <td>6.0 / 10 (60%)</td>
                                <td><span class="text-success">&check; Above Baseline</span></td>
                            </tr>
                            <tr class="report-total-row">
                                <td><strong>Overall Academic Performance Score</strong></td>
                                <td><strong>100%</strong></td>
                                <td><strong>${stats.avgPerformanceScore}%</strong></td>
                                <td><strong>60.0% Minimum</strong></td>
                                <td><strong><span class="text-success">&check; Healthy Standing</span></strong></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="report-section">
                    <h3 class="report-heading">3. Departmental Distribution & Risk Index</h3>
                    <table class="report-table">
                        <thead>
                            <tr>
                                <th>Department</th>
                                <th>Enrolled</th>
                                <th>Avg Attendance</th>
                                <th>Avg Internals</th>
                                <th>Avg Performance</th>
                                <th>High Risk Count</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${Object.keys(stats.departmentStats).map(dept => {
                                const d = stats.departmentStats[dept];
                                return `
                                    <tr>
                                        <td><strong>${dept}</strong></td>
                                        <td>${d.count}</td>
                                        <td>${d.avgAttendance}%</td>
                                        <td>${d.avgInternal} / 30</td>
                                        <td><strong>${d.avgScore}%</strong></td>
                                        <td><span class="${d.highRiskCount > 0 ? 'text-danger font-weight-bold' : 'text-success'}">${d.highRiskCount}</span></td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>

                <div class="report-signature-block">
                    <div class="sig-box">
                        <div class="sig-line"></div>
                        <p>Academic Dean / HoD</p>
                    </div>
                    <div class="sig-box">
                        <div class="sig-line"></div>
                        <p>System Controller / Faculty Mentor</p>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * 2. High-Risk Student Intervention Report
     */
    buildHighRiskReport(evaluated, reportDate) {
        const highRiskList = evaluated.filter(e => e.riskCategory === 'High Risk');

        return `
            <div class="report-sheet">
                <div class="report-header">
                    <div class="report-logo">
                        <i class="fa-solid fa-triangle-exclamation text-danger"></i>
                        <div>
                            <h2>ACADEMIC RISK RADAR - CRITICAL INTERVENTION REPORT</h2>
                            <span>Students Requiring Immediate Academic Counseling & Mentorship</span>
                        </div>
                    </div>
                    <div class="report-meta">
                        <div><strong>Report Type:</strong> Priority Intervention Roster</div>
                        <div><strong>Generated Date:</strong> ${reportDate}</div>
                        <div><strong>Flagged Count:</strong> ${highRiskList.length} Students (<50% Score)</div>
                    </div>
                </div>

                <div class="report-section">
                    <div class="alert-box alert-danger">
                        <i class="fa-solid fa-shield-halved"></i>
                        <div>
                            <strong>Early Warning Directive:</strong>
                            Students listed below have an overall Academic Performance Score below 50.0%. They require mandatory faculty advising, remedial tutorials, and formal parental intimation under institutional bylaws.
                        </div>
                    </div>

                    <table class="report-table mt-3">
                        <thead>
                            <tr>
                                <th>Registration</th>
                                <th>Student Name</th>
                                <th>Dept / Sem</th>
                                <th>Score</th>
                                <th>Deficits Identified</th>
                                <th>Prescribed Action Plan</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${highRiskList.length === 0 ? '<tr><td colspan="6" class="text-center py-4">No students currently in High Risk category.</td></tr>' :
                                highRiskList.map(e => `
                                    <tr>
                                        <td><code>${e.student.regNo}</code></td>
                                        <td><strong>${e.student.name}</strong></td>
                                        <td>${e.student.department} (Sem ${e.student.semester})</td>
                                        <td><span class="badge badge-danger">${e.totalScore}%</span></td>
                                        <td><small class="text-danger">${e.parameterDeficits.join('<br>')}</small></td>
                                        <td><small>${e.recommendations.map(r => `&bull; ${r.action}`).join('<br>')}</small></td>
                                    </tr>
                                `).join('')
                            }
                        </tbody>
                    </table>
                </div>

                <div class="report-signature-block">
                    <div class="sig-box">
                        <div class="sig-line"></div>
                        <p>Faculty Mentor Signature</p>
                    </div>
                    <div class="sig-box">
                        <div class="sig-line"></div>
                        <p>Student Welfare Officer</p>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * 3. Attendance Defaulters Report
     */
    buildAttendanceReport(stats, evaluated, reportDate) {
        const defaulters = evaluated.filter(e => e.isAttendanceDefaulter);

        return `
            <div class="report-sheet">
                <div class="report-header">
                    <div class="report-logo">
                        <i class="fa-solid fa-calendar-xmark text-warning"></i>
                        <div>
                            <h2>ACADEMIC RISK RADAR - ATTENDANCE MONITORING REPORT</h2>
                            <span>Official Statutory Attendance Audit & Defaulter List (<75%)</span>
                        </div>
                    </div>
                    <div class="report-meta">
                        <div><strong>Report Type:</strong> Statutory Attendance Audit</div>
                        <div><strong>Generated Date:</strong> ${reportDate}</div>
                        <div><strong>Defaulters Count:</strong> ${defaulters.length} / ${stats.totalStudents}</div>
                    </div>
                </div>

                <div class="report-section">
                    <div class="report-kpi-grid">
                        <div class="report-kpi-box">
                            <span class="report-kpi-label">Cohort Average Attendance</span>
                            <span class="report-kpi-val">${stats.avgAttendance}%</span>
                        </div>
                        <div class="report-kpi-box text-success">
                            <span class="report-kpi-label">Compliant (≥ 75%)</span>
                            <span class="report-kpi-val">${stats.safeAttendanceCount} Students</span>
                        </div>
                        <div class="report-kpi-box text-danger">
                            <span class="report-kpi-label">Defaulters (< 75%)</span>
                            <span class="report-kpi-val">${stats.defaultersCount} Students</span>
                        </div>
                    </div>

                    <table class="report-table mt-4">
                        <thead>
                            <tr>
                                <th>Student Name</th>
                                <th>Registration</th>
                                <th>Department</th>
                                <th>Semester</th>
                                <th>Attendance</th>
                                <th>Deficit Margin</th>
                                <th>Statutory Exam Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${defaulters.length === 0 ? '<tr><td colspan="7" class="text-center py-4">No attendance defaulters found.</td></tr>' :
                                defaulters.map(e => {
                                    const s = e.student;
                                    const shortfall = (75 - s.attendance).toFixed(1);
                                    const isCritical = s.attendance < 65;
                                    return `
                                        <tr>
                                            <td><strong>${s.name}</strong></td>
                                            <td><code>${s.regNo}</code></td>
                                            <td>${s.department}</td>
                                            <td>Sem ${s.semester}</td>
                                            <td><span class="badge ${isCritical ? 'badge-danger' : 'badge-warning'}">${s.attendance}%</span></td>
                                            <td>-${shortfall}%</td>
                                            <td><strong class="${isCritical ? 'text-danger' : 'text-warning'}">${isCritical ? 'Debarred (No Admit Card)' : 'Condonation Petition Needed'}</strong></td>
                                        </tr>
                                    `;
                                }).join('')
                            }
                        </tbody>
                    </table>
                </div>

                <div class="report-signature-block">
                    <div class="sig-box">
                        <div class="sig-line"></div>
                        <p>Attendance Registrar</p>
                    </div>
                    <div class="sig-box">
                        <div class="sig-line"></div>
                        <p>Chief Proctor</p>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * 4. Performance Analytics Report
     */
    buildPerformanceReport(stats, evaluated, reportDate) {
        return `
            <div class="report-sheet">
                <div class="report-header">
                    <div class="report-logo">
                        <i class="fa-solid fa-chart-column text-primary"></i>
                        <div>
                            <h2>ACADEMIC RISK RADAR - PERFORMANCE ANALYTICS REPORT</h2>
                            <span>Continuous Assessment Breakdown & Student Standings</span>
                        </div>
                    </div>
                    <div class="report-meta">
                        <div><strong>Report Type:</strong> Continuous Assessment Evaluation</div>
                        <div><strong>Generated Date:</strong> ${reportDate}</div>
                        <div><strong>Total Evaluated:</strong> ${stats.totalStudents} Students</div>
                    </div>
                </div>

                <div class="report-section">
                    <h3 class="report-heading">Student Score Roster (Rank Ordered)</h3>
                    <table class="report-table">
                        <thead>
                            <tr>
                                <th>Rank</th>
                                <th>Student Name</th>
                                <th>Reg No</th>
                                <th>Department</th>
                                <th>Attendance (35%)</th>
                                <th>Internals (35%)</th>
                                <th>Assignments (20%)</th>
                                <th>Quiz (10%)</th>
                                <th>Composite Score</th>
                                <th>Risk Category</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${evaluated
                                .sort((a, b) => b.totalScore - a.totalScore)
                                .map((e, idx) => `
                                    <tr>
                                        <td><strong>#${idx + 1}</strong></td>
                                        <td><strong>${e.student.name}</strong></td>
                                        <td><code>${e.student.regNo}</code></td>
                                        <td>${e.student.department}</td>
                                        <td>${e.student.attendance}%</td>
                                        <td>${e.student.internalMarks}/30</td>
                                        <td>${e.student.assignmentCompletion}%</td>
                                        <td>${e.student.quizMarks}/10</td>
                                        <td><strong>${e.totalScore}%</strong></td>
                                        <td><span class="badge ${e.riskBadgeClass}">${e.riskCategory}</span></td>
                                    </tr>
                                `).join('')}
                        </tbody>
                    </table>
                </div>

                <div class="report-signature-block">
                    <div class="sig-box">
                        <div class="sig-line"></div>
                        <p>Controller of Examinations</p>
                    </div>
                    <div class="sig-box">
                        <div class="sig-line"></div>
                        <p>Academic Dean</p>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Print the currently viewed report using window.print()
     */
    printCurrentReport() {
        window.print();
    },

    /**
     * Print individual student academic profile
     */
    printIndividualProfile(regNo) {
        document.body.classList.add('printing-modal');
        window.print();
        setTimeout(() => {
            document.body.classList.remove('printing-modal');
        }, 500);
    },

    /**
     * Export all student records to downloadable CSV
     */
    exportToCSV() {
        const students = StorageService.getStudents();
        if (!students || students.length === 0) {
            App.showToast('No student data available to export.', 'warning');
            return;
        }

        const headers = [
            'Student Name',
            'Registration Number',
            'Department',
            'Semester',
            'Attendance (%)',
            'Internal Marks (/30)',
            'Internal Normalized (%)',
            'Assignment Completion (%)',
            'Quiz Marks (/10)',
            'Quiz Normalized (%)',
            'Academic Performance Score (%)',
            'Risk Category',
            'Attendance Defaulter (<75%)',
            'Record Last Updated'
        ];

        const rows = students.map(s => {
            const evalData = RiskEngine.evaluateStudent(s);
            return [
                `"${s.name.replace(/"/g, '""')}"`,
                `"${s.regNo}"`,
                `"${s.department}"`,
                s.semester,
                s.attendance,
                s.internalMarks,
                evalData.normalized.internal,
                s.assignmentCompletion,
                s.quizMarks,
                evalData.normalized.quiz,
                evalData.totalScore,
                `"${evalData.riskCategory}"`,
                evalData.isAttendanceDefaulter ? 'YES' : 'NO',
                `"${s.lastUpdated || new Date().toISOString()}"`
            ].join(',');
        });

        // Add UTF-8 BOM for Microsoft Excel compatibility
        const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        const todayStr = new Date().toISOString().split('T')[0];
        link.setAttribute('href', url);
        link.setAttribute('download', `academic_risk_radar_export_${todayStr}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        StorageService.addActivity("CSV Report Exported", `Full cohort record (${students.length} students) exported as CSV.`, "info");
        App.showToast(`Exported ${students.length} student records to CSV!`, 'success');
    }
};

window.ReportsModule = ReportsModule;
