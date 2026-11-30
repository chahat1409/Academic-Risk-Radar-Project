/**
 * ACADEMIC RISK RADAR - Academic Risk Analysis Engine
 * Rule-based academic risk calculation, classification, and dynamic recommendation algorithm.
 * 
 * Evaluation Weights:
 * - Attendance: 35% (0.35)
 * - Internal Assessment: 35% (0.35) [Normalized from out of 30]
 * - Assignment Completion: 20% (0.20)
 * - Quiz Marks: 10% (0.10) [Normalized from out of 10]
 * 
 * Classification Criteria:
 * - Low Risk: Score >= 75
 * - Medium Risk: 50 <= Score < 75
 * - High Risk: Score < 50
 */

const RiskEngine = {
    // Model Weight Configurations
    WEIGHTS: {
        ATTENDANCE: 0.35,
        INTERNAL: 0.35,
        ASSIGNMENT: 0.20,
        QUIZ: 0.10
    },

    // Benchmark Max Values
    MAX_MARKS: {
        INTERNAL: 30,
        QUIZ: 10
    },

    // Risk Score Thresholds
    THRESHOLDS: {
        LOW_RISK_MIN: 75.0,
        MEDIUM_RISK_MIN: 50.0
    },

    /**
     * Normalizes a metric value to a percentage (0 - 100%)
     * @param {number} value Raw score
     * @param {number} max Maximum attainable marks
     * @returns {number} Normalized percentage
     */
    normalize(value, max) {
        if (!max || max <= 0) return 0;
        const normalized = (Number(value) / max) * 100;
        return Math.min(100, Math.max(0, parseFloat(normalized.toFixed(2))));
    },

    /**
     * Comprehensive risk evaluation for a single student record
     * @param {Object} student Student record
     * @returns {Object} Full analytical profile with score, breakdown, category, & recommendations
     */
    evaluateStudent(student) {
        // 1. Parameter Normalization
        const attendanceNorm = Math.min(100, Math.max(0, Number(student.attendance) || 0));
        const internalNorm = this.normalize(student.internalMarks, this.MAX_MARKS.INTERNAL);
        const assignmentNorm = Math.min(100, Math.max(0, Number(student.assignmentCompletion) || 0));
        const quizNorm = this.normalize(student.quizMarks, this.MAX_MARKS.QUIZ);

        // 2. Weighted Score Contributions
        const attendanceWeighted = attendanceNorm * this.WEIGHTS.ATTENDANCE;
        const internalWeighted = internalNorm * this.WEIGHTS.INTERNAL;
        const assignmentWeighted = assignmentNorm * this.WEIGHTS.ASSIGNMENT;
        const quizWeighted = quizNorm * this.WEIGHTS.QUIZ;

        // 3. Final Academic Performance Score
        const totalScoreRaw = attendanceWeighted + internalWeighted + assignmentWeighted + quizWeighted;
        const totalScore = parseFloat(totalScoreRaw.toFixed(2));

        // 4. Risk Classification
        let riskCategory = "";
        let riskBadgeClass = "";
        let riskColor = "";
        let riskIcon = "";
        let riskStatusText = "";

        if (totalScore >= this.THRESHOLDS.LOW_RISK_MIN) {
            riskCategory = "Low Risk";
            riskBadgeClass = "badge-low-risk";
            riskColor = "#10B981"; // Emerald Green
            riskIcon = "fa-circle-check";
            riskStatusText = "Satisfactory Progress - On track for academic distinction.";
        } else if (totalScore >= this.THRESHOLDS.MEDIUM_RISK_MIN) {
            riskCategory = "Medium Risk";
            riskBadgeClass = "badge-medium-risk";
            riskColor = "#F59E0B"; // Amber
            riskIcon = "fa-triangle-exclamation";
            riskStatusText = "Academic Caution - Moderate performance requiring monitored intervention.";
        } else {
            riskCategory = "High Risk";
            riskBadgeClass = "badge-high-risk";
            riskColor = "#EF4444"; // Crimson Red
            riskIcon = "fa-circle-exclamation";
            riskStatusText = "Critical Early Warning - Severe deficit in primary performance metrics.";
        }

        // 5. Critical Parameter Identification & Explanation Formulation
        const parameterDeficits = [];
        const recommendations = [];

        // Check Attendance (Statutory benchmark: 75%)
        if (attendanceNorm < 75) {
            parameterDeficits.push(`Attendance is at ${attendanceNorm}% (below statutory 75% threshold)`);
            recommendations.push({
                area: "Attendance",
                icon: "fa-calendar-check",
                action: "Mandatory regular attendance in scheduled lectures & practical labs to prevent examination debarment."
            });
        }

        // Check Internal Assessment (Passing benchmark: 50% => 15/30)
        if (internalNorm < 50) {
            parameterDeficits.push(`Internal score is ${student.internalMarks}/${this.MAX_MARKS.INTERNAL} (${internalNorm}%)`);
            recommendations.push({
                area: "Internal Assessment",
                icon: "fa-book-open",
                action: "Participate in faculty office hours, complete remedial worksheets, and review previous exam papers."
            });
        } else if (internalNorm < 65) {
            recommendations.push({
                area: "Internal Assessment",
                icon: "fa-book-open",
                action: "Aim for score enhancement through mid-term re-evaluations and concept-reinforcement sessions."
            });
        }

        // Check Assignment Completion (Benchmark: 70%)
        if (assignmentNorm < 70) {
            parameterDeficits.push(`Assignment submission rate is at ${assignmentNorm}%`);
            recommendations.push({
                area: "Coursework & Assignments",
                icon: "fa-file-lines",
                action: "Submit pending continuous assessment assignments and lab journals prior to grading deadlines."
            });
        }

        // Check Quiz Performance (Benchmark: 60% => 6/10)
        if (quizNorm < 60) {
            parameterDeficits.push(`Quiz average is ${student.quizMarks}/${this.MAX_MARKS.QUIZ} (${quizNorm}%)`);
            recommendations.push({
                area: "Quizzes & Flash Tests",
                icon: "fa-stopwatch",
                action: "Implement weekly chapter-end revisions and active recall tests to improve quick recall marks."
            });
        }

        // If high performing student with zero deficits
        if (parameterDeficits.length === 0) {
            recommendations.push({
                area: "Academic Enrichment",
                icon: "fa-award",
                action: "Maintain current trajectory; encourage enrollment in advanced honors projects and peer-tutoring."
            });
        }

        // Dynamic Analytical Explanation Synthesis
        let explanation = "";
        if (riskCategory === "High Risk") {
            explanation = `Student is classified as HIGH RISK (${totalScore}/100) due to acute deficiencies: ${parameterDeficits.join(", ")}. Immediate academic mentoring and parental notification are strongly recommended.`;
        } else if (riskCategory === "Medium Risk") {
            explanation = `Student is classified as MEDIUM RISK (${totalScore}/100). Overall performance is balanced but exhibits vulnerability in: ${parameterDeficits.length > 0 ? parameterDeficits.join(", ") : "general consistency across mid-tier metrics"}. Focused improvement will elevate them to Low Risk.`;
        } else {
            explanation = `Student is classified as LOW RISK (${totalScore}/100). Demonstrates strong academic standing with consistent attendance (${attendanceNorm}%) and solid continuous evaluation metrics.`;
        }

        return {
            student,
            totalScore,
            riskCategory,
            riskBadgeClass,
            riskColor,
            riskIcon,
            riskStatusText,
            normalized: {
                attendance: attendanceNorm,
                internal: internalNorm,
                assignment: assignmentNorm,
                quiz: quizNorm
            },
            weighted: {
                attendance: parseFloat(attendanceWeighted.toFixed(2)),
                internal: parseFloat(internalWeighted.toFixed(2)),
                assignment: parseFloat(assignmentWeighted.toFixed(2)),
                quiz: parseFloat(quizWeighted.toFixed(2))
            },
            parameterDeficits,
            recommendations,
            explanation,
            isAttendanceDefaulter: attendanceNorm < 75
        };
    },

    /**
     * Compute aggregate metrics across all active students
     * @param {Array} students 
     * @returns {Object} Aggregated institutional intelligence metrics
     */
    calculateAggregateStats(students = []) {
        if (!students || students.length === 0) {
            return {
                totalStudents: 0,
                lowRiskCount: 0,
                mediumRiskCount: 0,
                highRiskCount: 0,
                lowRiskPercent: 0,
                mediumRiskPercent: 0,
                highRiskPercent: 0,
                avgAttendance: 0,
                avgInternalMarks: 0,
                avgQuizMarks: 0,
                avgAssignment: 0,
                avgPerformanceScore: 0,
                defaultersCount: 0,
                safeAttendanceCount: 0,
                departmentStats: {}
            };
        }

        const evaluatedList = students.map(s => this.evaluateStudent(s));
        const total = evaluatedList.length;

        // Risk Category Counts
        const lowRiskCount = evaluatedList.filter(e => e.riskCategory === "Low Risk").length;
        const mediumRiskCount = evaluatedList.filter(e => e.riskCategory === "Medium Risk").length;
        const highRiskCount = evaluatedList.filter(e => e.riskCategory === "High Risk").length;

        // Averages using reduce()
        const sumAttendance = students.reduce((acc, s) => acc + (Number(s.attendance) || 0), 0);
        const sumInternal = students.reduce((acc, s) => acc + (Number(s.internalMarks) || 0), 0);
        const sumQuiz = students.reduce((acc, s) => acc + (Number(s.quizMarks) || 0), 0);
        const sumAssignment = students.reduce((acc, s) => acc + (Number(s.assignmentCompletion) || 0), 0);
        const sumScore = evaluatedList.reduce((acc, e) => acc + e.totalScore, 0);

        const defaultersCount = evaluatedList.filter(e => e.isAttendanceDefaulter).length;

        // Department-wise grouping
        const departmentStats = {};
        students.forEach(student => {
            const dept = student.department || "Other";
            if (!departmentStats[dept]) {
                departmentStats[dept] = {
                    count: 0,
                    sumScore: 0,
                    sumAttendance: 0,
                    sumInternal: 0,
                    sumAssignment: 0,
                    sumQuiz: 0,
                    highRiskCount: 0
                };
            }
            const evalRecord = this.evaluateStudent(student);
            departmentStats[dept].count += 1;
            departmentStats[dept].sumScore += evalRecord.totalScore;
            departmentStats[dept].sumAttendance += Number(student.attendance) || 0;
            departmentStats[dept].sumInternal += Number(student.internalMarks) || 0;
            departmentStats[dept].sumAssignment += Number(student.assignmentCompletion) || 0;
            departmentStats[dept].sumQuiz += Number(student.quizMarks) || 0;
            if (evalRecord.riskCategory === "High Risk") {
                departmentStats[dept].highRiskCount += 1;
            }
        });

        // Compute department averages
        Object.keys(departmentStats).forEach(dept => {
            const d = departmentStats[dept];
            d.avgScore = parseFloat((d.sumScore / d.count).toFixed(1));
            d.avgAttendance = parseFloat((d.sumAttendance / d.count).toFixed(1));
            d.avgInternal = parseFloat((d.sumInternal / d.count).toFixed(1));
            d.avgAssignment = parseFloat((d.sumAssignment / d.count).toFixed(1));
            d.avgQuiz = parseFloat((d.sumQuiz / d.count).toFixed(1));
        });

        return {
            totalStudents: total,
            lowRiskCount,
            mediumRiskCount,
            highRiskCount,
            lowRiskPercent: parseFloat(((lowRiskCount / total) * 100).toFixed(1)),
            mediumRiskPercent: parseFloat(((mediumRiskCount / total) * 100).toFixed(1)),
            highRiskPercent: parseFloat(((highRiskCount / total) * 100).toFixed(1)),
            avgAttendance: parseFloat((sumAttendance / total).toFixed(1)),
            avgInternalMarks: parseFloat((sumInternal / total).toFixed(1)),
            avgQuizMarks: parseFloat((sumQuiz / total).toFixed(1)),
            avgAssignment: parseFloat((sumAssignment / total).toFixed(1)),
            avgPerformanceScore: parseFloat((sumScore / total).toFixed(1)),
            defaultersCount,
            safeAttendanceCount: total - defaultersCount,
            departmentStats
        };
    }
};

// Export to window scope
window.RiskEngine = RiskEngine;
