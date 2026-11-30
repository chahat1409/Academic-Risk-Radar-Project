/**
 * ACADEMIC RISK RADAR - Storage & State Management Module
 * Handles LocalStorage persistence, default sample datasets, and activity logging.
 */

// Key constants for browser LocalStorage
const STORAGE_KEYS = {
    STUDENTS: 'academic_risk_radar_students_v1',
    ACTIVITIES: 'academic_risk_radar_activities_v1'
};

// 14 Realistic Initial Sample Student Records
// Covering all risk categories (Low, Medium, High) across multiple departments & semesters
const DEFAULT_STUDENTS = [
    {
        name: "Aarav Mehta",
        regNo: "REG2024CS001",
        department: "Computer Science",
        semester: 4,
        attendance: 94,
        internalMarks: 27,
        assignmentCompletion: 95,
        quizMarks: 9,
        lastUpdated: "2026-11-20T10:30:00.000Z"
    },
    {
        name: "Meera Joshi",
        regNo: "REG2024IT009",
        department: "Information Technology",
        semester: 4,
        attendance: 88,
        internalMarks: 25,
        assignmentCompletion: 90,
        quizMarks: 8,
        lastUpdated: "2026-11-20T11:15:00.000Z"
    },
    {
        name: "Siddharth Reddy",
        regNo: "REG2024DS003",
        department: "Data Science",
        semester: 6,
        attendance: 92,
        internalMarks: 26,
        assignmentCompletion: 88,
        quizMarks: 9,
        lastUpdated: "2026-11-20T12:00:00.000Z"
    },
    {
        name: "Kavya Nambiar",
        regNo: "REG2024EC011",
        department: "Electronics & Comm",
        semester: 4,
        attendance: 86,
        internalMarks: 23,
        assignmentCompletion: 85,
        quizMarks: 8,
        lastUpdated: "2026-11-20T14:20:00.000Z"
    },
    {
        name: "Aryan Bhattacharya",
        regNo: "REG2024CS029",
        department: "Computer Science",
        semester: 6,
        attendance: 90,
        internalMarks: 24,
        assignmentCompletion: 82,
        quizMarks: 8,
        lastUpdated: "2026-11-20T15:45:00.000Z"
    },
    {
        name: "Ananya Iyer",
        regNo: "REG2024CS042",
        department: "Computer Science",
        semester: 4,
        attendance: 76,
        internalMarks: 17,
        assignmentCompletion: 68,
        quizMarks: 6,
        lastUpdated: "2026-11-21T09:10:00.000Z"
    },
    {
        name: "Rohan Gupta",
        regNo: "REG2024DS019",
        department: "Data Science",
        semester: 4,
        attendance: 72,
        internalMarks: 18,
        assignmentCompletion: 65,
        quizMarks: 7,
        lastUpdated: "2026-11-21T10:40:00.000Z"
    },
    {
        name: "Priya Nair",
        regNo: "REG2024IT055",
        department: "Information Technology",
        semester: 6,
        attendance: 80,
        internalMarks: 15,
        assignmentCompletion: 72,
        quizMarks: 5,
        lastUpdated: "2026-11-21T11:30:00.000Z"
    },
    {
        name: "Devendra Rao",
        regNo: "REG2024EC022",
        department: "Electronics & Comm",
        semester: 6,
        attendance: 68,
        internalMarks: 19,
        assignmentCompletion: 75,
        quizMarks: 6,
        lastUpdated: "2026-11-21T13:15:00.000Z"
    },
    {
        name: "Tanya Sengupta",
        regNo: "REG2024ME012",
        department: "Mechanical Engg",
        semester: 4,
        attendance: 74,
        internalMarks: 16,
        assignmentCompletion: 60,
        quizMarks: 5,
        lastUpdated: "2026-11-21T14:50:00.000Z"
    },
    {
        name: "Vikram Sharma",
        regNo: "REG2024CS014",
        department: "Computer Science",
        semester: 4,
        attendance: 52,
        internalMarks: 8,
        assignmentCompletion: 45,
        quizMarks: 2,
        lastUpdated: "2026-11-21T16:00:00.000Z"
    },
    {
        name: "Aisha Khan",
        regNo: "REG2024IT028",
        department: "Information Technology",
        semester: 6,
        attendance: 61,
        internalMarks: 11,
        assignmentCompletion: 50,
        quizMarks: 3,
        lastUpdated: "2026-11-22T08:30:00.000Z"
    },
    {
        name: "Rahul Verma",
        regNo: "REG2024EC005",
        department: "Electronics & Comm",
        semester: 4,
        attendance: 48,
        internalMarks: 9,
        assignmentCompletion: 40,
        quizMarks: 4,
        lastUpdated: "2026-11-22T09:45:00.000Z"
    },
    {
        name: "Sneha Patel",
        regNo: "REG2024ME031",
        department: "Mechanical Engg",
        semester: 6,
        attendance: 58,
        internalMarks: 12,
        assignmentCompletion: 48,
        quizMarks: 2,
        lastUpdated: "2026-11-22T11:00:00.000Z"
    }
];

// Initial activity log entries
const DEFAULT_ACTIVITIES = [
    {
        id: "act-1",
        action: "High Risk Alert Triggered",
        details: "Vikram Sharma (REG2024CS014) scored 38.5% with attendance below 55%",
        type: "danger",
        timestamp: "2026-11-22T11:30:00.000Z"
    },
    {
        id: "act-2",
        action: "Attendance Warning",
        details: "Rahul Verma (REG2024EC005) flagged for critical attendance (48%)",
        type: "warning",
        timestamp: "2026-11-22T10:15:00.000Z"
    },
    {
        id: "act-3",
        action: "Assessment Records Synced",
        details: "14 student records evaluated across 5 academic departments",
        type: "info",
        timestamp: "2026-11-22T09:00:00.000Z"
    },
    {
        id: "act-4",
        action: "Performance Honor",
        details: "Aarav Mehta (REG2024CS001) achieved highest academic score (92.4%)",
        type: "success",
        timestamp: "2026-11-21T16:40:00.000Z"
    }
];

/**
 * Storage Controller Object
 */
const StorageService = {
    /**
     * Retrieve student records from LocalStorage
     * Falls back to sample data if empty, corrupt, or invalid
     * @returns {Array} Array of student objects
     */
    getStudents() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.STUDENTS);
            if (!raw) {
                this.saveStudents(DEFAULT_STUDENTS);
                return JSON.parse(JSON.stringify(DEFAULT_STUDENTS));
            }
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed) || parsed.length === 0) {
                this.saveStudents(DEFAULT_STUDENTS);
                return JSON.parse(JSON.stringify(DEFAULT_STUDENTS));
            }
            return parsed;
        } catch (error) {
            console.error("Storage error while loading students:", error);
            this.saveStudents(DEFAULT_STUDENTS);
            return JSON.parse(JSON.stringify(DEFAULT_STUDENTS));
        }
    },

    /**
     * Save student records to LocalStorage
     * @param {Array} students 
     */
    saveStudents(students) {
        try {
            localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
            return true;
        } catch (error) {
            console.error("Storage error while saving students:", error);
            return false;
        }
    },

    /**
     * Retrieve activity logs from LocalStorage
     * @returns {Array}
     */
    getActivities() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
            if (!raw) {
                this.saveActivities(DEFAULT_ACTIVITIES);
                return JSON.parse(JSON.stringify(DEFAULT_ACTIVITIES));
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.error("Storage error while loading activities:", error);
            return [];
        }
    },

    /**
     * Save activity log array
     * @param {Array} activities 
     */
    saveActivities(activities) {
        try {
            localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities));
        } catch (error) {
            console.error("Storage error saving activities:", error);
        }
    },

    /**
     * Log a new activity item
     * @param {string} action Brief title
     * @param {string} details Descriptive text
     * @param {string} type 'success' | 'warning' | 'danger' | 'info'
     */
    addActivity(action, details, type = 'info') {
        const activities = this.getActivities();
        const newActivity = {
            id: 'act-' + Date.now(),
            action,
            details,
            type,
            timestamp: new Date().toISOString()
        };
        // Keep most recent 20 activities
        activities.unshift(newActivity);
        if (activities.length > 20) {
            activities.pop();
        }
        this.saveActivities(activities);
        return newActivity;
    },

    /**
     * Reset database to initial pristine demo dataset
     */
    resetDemoData() {
        const freshStudents = JSON.parse(JSON.stringify(DEFAULT_STUDENTS));
        const freshActivities = JSON.parse(JSON.stringify(DEFAULT_ACTIVITIES));
        this.saveStudents(freshStudents);
        this.saveActivities(freshActivities);
        this.addActivity("System Reset", "Demo student records and telemetry restored to defaults", "warning");
        return freshStudents;
    }
};

// Export to window scope for modular browser script execution
window.StorageService = StorageService;
