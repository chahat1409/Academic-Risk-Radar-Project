/**
 * ACADEMIC RISK RADAR - Charts & Data Visualization Module
 * Powered by Chart.js CDN. Manages interactive dashboard, attendance, and performance charts.
 */

const ChartsService = {
    instances: {},

    // Theme Palette
    COLORS: {
        LOW_RISK: '#10B981',    // Emerald Green
        MED_RISK: '#F59E0B',    // Amber
        HIGH_RISK: '#EF4444',   // Crimson Red
        PRIMARY: '#3B82F6',     // Modern Royal Blue
        NAVY: '#1C2541',        // Dark Navy
        PURPLE: '#8B5CF6',      // Purple
        INDIGO: '#6366F1',      // Indigo
        TEXT: '#475569',
        GRID: '#E2E8F0'
    },

    /**
     * Destroy any active chart instance to prevent canvas reuse errors
     */
    destroyChart(key) {
        if (this.instances[key]) {
            this.instances[key].destroy();
            delete this.instances[key];
        }
    },

    /**
     * Initialize all application charts
     */
    initAll() {
        const students = StorageService.getStudents();
        this.renderRiskDistributionChart(students);
        this.renderAcademicPerformanceChart(students);
        this.renderAttendanceTrendChart(students);
        this.renderAttendanceDistributionChart(students);
        this.renderDeptPerformanceChart(students);
    },

    /**
     * Update all active charts with fresh student data
     */
    updateAll() {
        const students = StorageService.getStudents();
        this.renderRiskDistributionChart(students);
        this.renderAcademicPerformanceChart(students);
        this.renderAttendanceTrendChart(students);
        this.renderAttendanceDistributionChart(students);
        this.renderDeptPerformanceChart(students);
        // Also re-run student comparison if inputs exist
        if (window.StudentsModule && StudentsModule.handleStudentComparison) {
            StudentsModule.handleStudentComparison();
        }
    },

    /**
     * Chart 1: Dashboard Doughnut Chart - Risk Category Distribution
     */
    renderRiskDistributionChart(students) {
        const canvas = document.getElementById('chart-risk-distribution');
        if (!canvas) return;

        this.destroyChart('riskDistribution');

        const stats = RiskEngine.calculateAggregateStats(students);

        const ctx = canvas.getContext('2d');
        this.instances.riskDistribution = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Low Risk', 'Medium Risk', 'High Risk'],
                datasets: [{
                    data: [stats.lowRiskCount, stats.mediumRiskCount, stats.highRiskCount],
                    backgroundColor: [this.COLORS.LOW_RISK, this.COLORS.MED_RISK, this.COLORS.HIGH_RISK],
                    borderColor: '#ffffff',
                    borderWidth: 3,
                    hoverOffset: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            boxWidth: 14,
                            padding: 16,
                            font: { family: "'Inter', sans-serif", size: 12, weight: '500' },
                            color: this.COLORS.TEXT
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const total = stats.totalStudents || 1;
                                const val = context.raw;
                                const pct = ((val / total) * 100).toFixed(1);
                                return ` ${context.label}: ${val} students (${pct}%)`;
                            }
                        }
                    }
                },
                cutout: '68%'
            }
        });
    },

    /**
     * Chart 2: Dashboard Bar Chart - Academic Evaluation Components Average
     */
    renderAcademicPerformanceChart(students) {
        const canvas = document.getElementById('chart-academic-performance');
        if (!canvas) return;

        this.destroyChart('academicPerformance');

        const stats = RiskEngine.calculateAggregateStats(students);
        const normInternalsAvg = parseFloat(((stats.avgInternalMarks / 30) * 100).toFixed(1));
        const normQuizAvg = parseFloat(((stats.avgQuizMarks / 10) * 100).toFixed(1));

        const ctx = canvas.getContext('2d');
        this.instances.academicPerformance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [
                    'Attendance (35%)', 
                    'Internals (35%)', 
                    'Assignments (20%)', 
                    'Quizzes (10%)',
                    'Overall Avg Score'
                ],
                datasets: [{
                    label: 'Cohort Average (%)',
                    data: [
                        stats.avgAttendance, 
                        normInternalsAvg, 
                        stats.avgAssignment, 
                        normQuizAvg,
                        stats.avgPerformanceScore
                    ],
                    backgroundColor: [
                        '#3B82F6',
                        '#6366F1',
                        '#8B5CF6',
                        '#EC4899',
                        '#10B981'
                    ],
                    borderRadius: 6,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (context) => ` Cohort Mean: ${context.raw}%`
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: (v) => v + '%',
                            font: { family: "'Inter', sans-serif", size: 11 },
                            color: this.COLORS.TEXT
                        },
                        grid: { color: this.COLORS.GRID, drawBorder: false }
                    },
                    x: {
                        ticks: {
                            font: { family: "'Inter', sans-serif", size: 11, weight: '500' },
                            color: this.COLORS.TEXT
                        },
                        grid: { display: false }
                    }
                }
            }
        });
    },

    /**
     * Chart 3: Dashboard Line Chart - Attendance & Academic Score Trajectory by Department
     */
    renderAttendanceTrendChart(students) {
        const canvas = document.getElementById('chart-attendance-trend');
        if (!canvas) return;

        this.destroyChart('attendanceTrend');

        const stats = RiskEngine.calculateAggregateStats(students);
        const deptNames = Object.keys(stats.departmentStats);
        const deptAttendance = deptNames.map(d => stats.departmentStats[d].avgAttendance);
        const deptScores = deptNames.map(d => stats.departmentStats[d].avgScore);

        const ctx = canvas.getContext('2d');
        this.instances.attendanceTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: deptNames.length > 0 ? deptNames : ['No Data'],
                datasets: [
                    {
                        label: 'Avg Attendance (%)',
                        data: deptAttendance.length > 0 ? deptAttendance : [0],
                        borderColor: '#3B82F6',
                        backgroundColor: 'rgba(59, 130, 246, 0.12)',
                        borderWidth: 2.5,
                        fill: true,
                        tension: 0.35,
                        pointBackgroundColor: '#3B82F6',
                        pointRadius: 4,
                        pointHoverRadius: 6
                    },
                    {
                        label: 'Avg Academic Score (%)',
                        data: deptScores.length > 0 ? deptScores : [0],
                        borderColor: '#10B981',
                        backgroundColor: 'rgba(16, 185, 129, 0.08)',
                        borderWidth: 2.5,
                        fill: true,
                        tension: 0.35,
                        pointBackgroundColor: '#10B981',
                        pointRadius: 4,
                        pointHoverRadius: 6
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            boxWidth: 12,
                            padding: 12,
                            font: { family: "'Inter', sans-serif", size: 12, weight: '500' },
                            color: this.COLORS.TEXT
                        }
                    }
                },
                scales: {
                    y: {
                        min: 30,
                        max: 100,
                        ticks: {
                            callback: (v) => v + '%',
                            font: { family: "'Inter', sans-serif", size: 11 },
                            color: this.COLORS.TEXT
                        },
                        grid: { color: this.COLORS.GRID, drawBorder: false }
                    },
                    x: {
                        ticks: {
                            font: { family: "'Inter', sans-serif", size: 11, weight: '500' },
                            color: this.COLORS.TEXT
                        },
                        grid: { display: false }
                    }
                }
            }
        });
    },

    /**
     * Chart 4: Attendance Monitoring Section - Attendance Bracket Distribution
     */
    renderAttendanceDistributionChart(students) {
        const canvas = document.getElementById('chart-attendance-distribution');
        if (!canvas) return;

        this.destroyChart('attendanceDistribution');

        let critical = 0;   // < 65%
        let warning = 0;    // 65% - 74.9%
        let good = 0;       // 75% - 84.9%
        let excellent = 0;  // >= 85%

        students.forEach(s => {
            const att = Number(s.attendance) || 0;
            if (att < 65) critical++;
            else if (att < 75) warning++;
            else if (att < 85) good++;
            else excellent++;
        });

        const ctx = canvas.getContext('2d');
        this.instances.attendanceDistribution = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Critical (< 65%)', 'Warning (65-74%)', 'Good (75-84%)', 'Excellent (≥ 85%)'],
                datasets: [{
                    data: [critical, warning, good, excellent],
                    backgroundColor: ['#EF4444', '#F59E0B', '#3B82F6', '#10B981'],
                    borderColor: '#ffffff',
                    borderWidth: 2,
                    hoverOffset: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            boxWidth: 12,
                            padding: 12,
                            font: { family: "'Inter', sans-serif", size: 11 },
                            color: this.COLORS.TEXT
                        }
                    }
                },
                cutout: '62%'
            }
        });
    },

    /**
     * Chart 5: Performance Analytics - Department-Wise Comparative Grouped Bar Chart
     */
    renderDeptPerformanceChart(students) {
        const canvas = document.getElementById('chart-dept-performance');
        if (!canvas) return;

        this.destroyChart('deptPerformance');

        const stats = RiskEngine.calculateAggregateStats(students);
        const deptNames = Object.keys(stats.departmentStats);
        const scores = deptNames.map(d => stats.departmentStats[d].avgScore);
        const attendance = deptNames.map(d => stats.departmentStats[d].avgAttendance);
        const internalsNorm = deptNames.map(d => parseFloat(((stats.departmentStats[d].avgInternal / 30) * 100).toFixed(1)));

        const ctx = canvas.getContext('2d');
        this.instances.deptPerformance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: deptNames,
                datasets: [
                    {
                        label: 'Academic Score (%)',
                        data: scores,
                        backgroundColor: '#3B82F6',
                        borderRadius: 4
                    },
                    {
                        label: 'Attendance (%)',
                        data: attendance,
                        backgroundColor: '#10B981',
                        borderRadius: 4
                    },
                    {
                        label: 'Internal Marks (%)',
                        data: internalsNorm,
                        backgroundColor: '#F59E0B',
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            boxWidth: 12,
                            font: { family: "'Inter', sans-serif", size: 12 },
                            color: this.COLORS.TEXT
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: (v) => v + '%',
                            font: { family: "'Inter', sans-serif", size: 11 },
                            color: this.COLORS.TEXT
                        },
                        grid: { color: this.COLORS.GRID, drawBorder: false }
                    },
                    x: {
                        ticks: {
                            font: { family: "'Inter', sans-serif", size: 11 },
                            color: this.COLORS.TEXT
                        },
                        grid: { display: false }
                    }
                }
            }
        });
    },

    /**
     * Chart 6: Performance Analytics - Radar Comparison between Two Selected Students
     */
    updateComparisonChart(evalA, evalB) {
        const canvas = document.getElementById('chart-student-comparison');
        if (!canvas) return;

        this.destroyChart('studentComparison');

        const ctx = canvas.getContext('2d');
        this.instances.studentComparison = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Attendance', 'Internals (Norm)', 'Assignments', 'Quiz (Norm)', 'Overall Score'],
                datasets: [
                    {
                        label: evalA.student.name,
                        data: [
                            evalA.normalized.attendance,
                            evalA.normalized.internal,
                            evalA.normalized.assignment,
                            evalA.normalized.quiz,
                            evalA.totalScore
                        ],
                        backgroundColor: 'rgba(59, 130, 246, 0.25)',
                        borderColor: '#3B82F6',
                        borderWidth: 2,
                        pointBackgroundColor: '#3B82F6'
                    },
                    {
                        label: evalB.student.name,
                        data: [
                            evalB.normalized.attendance,
                            evalB.normalized.internal,
                            evalB.normalized.assignment,
                            evalB.normalized.quiz,
                            evalB.totalScore
                        ],
                        backgroundColor: 'rgba(239, 68, 68, 0.25)',
                        borderColor: '#EF4444',
                        borderWidth: 2,
                        pointBackgroundColor: '#EF4444'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: this.COLORS.GRID },
                        grid: { color: this.COLORS.GRID },
                        suggestedMin: 0,
                        suggestedMax: 100,
                        ticks: {
                            stepSize: 20,
                            font: { size: 10 },
                            backdropColor: 'transparent'
                        }
                    }
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            boxWidth: 12,
                            font: { family: "'Inter', sans-serif", size: 12 }
                        }
                    }
                }
            }
        });
    }
};

window.ChartsService = ChartsService;
