/**
 * ACADEMIC RISK RADAR - Student Management Module
 * Handles Student CRUD, validation, table rendering, filters, sorting, and student profile dialogs.
 */

const StudentsModule = {
    currentEditRegNo: null,
    searchQuery: "",
    selectedDept: "ALL",
    selectedRisk: "ALL",
    sortBy: "NAME_ASC",

    /**
     * Initialize event listeners for student module
     */
    init() {
        this.bindEvents();
        this.renderTable();
        this.populateComparisonSelects();
    },

    /**
     * Bind UI event listeners
     */
    bindEvents() {
        // Search Input
        const searchInput = document.getElementById('student-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value.trim().toLowerCase();
                this.renderTable();
            });
        }

        // Department Filter
        const deptFilter = document.getElementById('student-dept-filter');
        if (deptFilter) {
            deptFilter.addEventListener('change', (e) => {
                this.selectedDept = e.target.value;
                this.renderTable();
            });
        }

        // Risk Category Filter
        const riskFilter = document.getElementById('student-risk-filter');
        if (riskFilter) {
            riskFilter.addEventListener('change', (e) => {
                this.selectedRisk = e.target.value;
                this.renderTable();
            });
        }

        // Sort By Filter
        const sortFilter = document.getElementById('student-sort-filter');
        if (sortFilter) {
            sortFilter.addEventListener('change', (e) => {
                this.sortBy = e.target.value;
                this.renderTable();
            });
        }

        // Add Student Button
        const addBtn = document.getElementById('btn-add-student');
        if (addBtn) {
            addBtn.addEventListener('click', () => this.openStudentModal());
        }

        // Quick Add Button in Header
        const quickAddBtn = document.getElementById('btn-quick-add');
        if (quickAddBtn) {
            quickAddBtn.addEventListener('click', () => this.openStudentModal());
        }

        // Student Form Submission
        const studentForm = document.getElementById('student-modal-form');
        if (studentForm) {
            studentForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Modal Close Buttons
        document.querySelectorAll('[data-close-modal]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modalId = e.currentTarget.getAttribute('data-close-modal');
                this.closeModal(modalId);
            });
        });

        // Close modal when clicking backdrop
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-backdrop')) {
                e.target.classList.remove('active');
            }
        });

        // Real-time form score preview on input change
        const formInputs = ['student-attendance', 'student-internals', 'student-assignments', 'student-quiz'];
        formInputs.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('input', () => this.updateFormScorePreview());
            }
        });
    },

    /**
     * Get filtered and sorted list of students
     */
    getFilteredStudents() {
        const students = StorageService.getStudents();

        return students
            .map(student => {
                const evalData = RiskEngine.evaluateStudent(student);
                return { ...student, evalData };
            })
            .filter(item => {
                // Search filter (Name or Reg No)
                const matchesSearch = !this.searchQuery ||
                    item.name.toLowerCase().includes(this.searchQuery) ||
                    item.regNo.toLowerCase().includes(this.searchQuery);

                // Department filter
                const matchesDept = this.selectedDept === "ALL" || item.department === this.selectedDept;

                // Risk Category filter
                let matchesRisk = true;
                if (this.selectedRisk !== "ALL") {
                    matchesRisk = item.evalData.riskCategory.toUpperCase().replace(/\s+/g, '_') === this.selectedRisk;
                }

                return matchesSearch && matchesDept && matchesRisk;
            })
            .sort((a, b) => {
                switch (this.sortBy) {
                    case 'NAME_ASC':
                        return a.name.localeCompare(b.name);
                    case 'NAME_DESC':
                        return b.name.localeCompare(a.name);
                    case 'SCORE_DESC':
                        return b.evalData.totalScore - a.evalData.totalScore;
                    case 'SCORE_ASC':
                        return a.evalData.totalScore - b.evalData.totalScore;
                    case 'ATTENDANCE_DESC':
                        return b.attendance - a.attendance;
                    case 'ATTENDANCE_ASC':
                        return a.attendance - b.attendance;
                    case 'REG_ASC':
                        return a.regNo.localeCompare(b.regNo);
                    default:
                        return 0;
                }
            });
    },

    /**
     * Render student records in the main data table
     */
    renderTable() {
        const tbody = document.getElementById('students-table-body');
        const emptyState = document.getElementById('students-empty-state');
        const recordsCount = document.getElementById('students-count-badge');
        if (!tbody) return;

        const filteredList = this.getFilteredStudents();

        if (recordsCount) {
            recordsCount.textContent = `${filteredList.length} Students`;
        }

        if (filteredList.length === 0) {
            tbody.innerHTML = '';
            if (emptyState) emptyState.style.display = 'block';
            return;
        }

        if (emptyState) emptyState.style.display = 'none';

        tbody.innerHTML = filteredList.map(item => {
            const { evalData } = item;
            const attendanceBadge = item.attendance < 75 
                ? `<span class="badge badge-danger"><i class="fa-solid fa-triangle-exclamation"></i> ${item.attendance}%</span>` 
                : `<span class="badge badge-success"><i class="fa-solid fa-check"></i> ${item.attendance}%</span>`;

            return `
                <tr>
                    <td>
                        <div class="student-cell">
                            <div class="avatar-circle">${item.name.charAt(0)}</div>
                            <div class="student-info">
                                <span class="student-name">${this.escapeHtml(item.name)}</span>
                                <span class="student-reg">${this.escapeHtml(item.regNo)}</span>
                            </div>
                        </div>
                    </td>
                    <td><span class="dept-tag">${this.escapeHtml(item.department)}</span></td>
                    <td>Sem ${item.semester}</td>
                    <td>${attendanceBadge}</td>
                    <td><strong>${item.internalMarks}</strong> <span class="text-muted">/ 30</span></td>
                    <td>${item.assignmentCompletion}%</td>
                    <td><strong>${item.quizMarks}</strong> <span class="text-muted">/ 10</span></td>
                    <td>
                        <div class="score-display">
                            <span class="score-number">${evalData.totalScore}%</span>
                            <div class="mini-progress-bar">
                                <div class="mini-progress-fill" style="width: ${evalData.totalScore}%; background-color: ${evalData.riskColor}"></div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <span class="badge ${evalData.riskBadgeClass}">
                            <i class="fa-solid ${evalData.riskIcon}"></i> ${evalData.riskCategory}
                        </span>
                    </td>
                    <td>
                        <div class="table-actions">
                            <button class="btn-icon" title="View Detailed Risk Profile" onclick="StudentsModule.openProfileModal('${item.regNo}')">
                                <i class="fa-solid fa-eye"></i>
                            </button>
                            <button class="btn-icon btn-edit" title="Edit Student" onclick="StudentsModule.openStudentModal('${item.regNo}')">
                                <i class="fa-solid fa-pen-to-square"></i>
                            </button>
                            <button class="btn-icon btn-delete" title="Delete Student" onclick="StudentsModule.handleDelete('${item.regNo}', '${this.escapeHtml(item.name)}')">
                                <i class="fa-solid fa-trash-can"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    },

    /**
     * Render Risk Analysis Module Cards & Grid
     */
    renderRiskAnalysisModule() {
        const container = document.getElementById('risk-cards-grid');
        const filterPill = document.querySelector('.risk-filter-pill.active');
        const filterVal = filterPill ? filterPill.getAttribute('data-risk-filter') : 'ALL';

        if (!container) return;

        const students = StorageService.getStudents();
        const evaluated = students.map(s => RiskEngine.evaluateStudent(s));

        const filtered = evaluated.filter(item => {
            if (filterVal === 'ALL') return true;
            return item.riskCategory.toUpperCase().replace(/\s+/g, '_') === filterVal;
        });

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="empty-state-card">
                    <i class="fa-solid fa-folder-open empty-icon"></i>
                    <h3>No students in this category</h3>
                    <p>There are currently no students matching the selected risk level.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = filtered.map(evalData => {
            const s = evalData.student;
            return `
                <div class="risk-card risk-border-${evalData.riskBadgeClass}">
                    <div class="risk-card-header">
                        <div class="risk-student-meta">
                            <h4>${this.escapeHtml(s.name)}</h4>
                            <span class="student-meta-sub">${s.regNo} &bull; ${s.department} (Sem ${s.semester})</span>
                        </div>
                        <span class="badge ${evalData.riskBadgeClass}">
                            <i class="fa-solid ${evalData.riskIcon}"></i> ${evalData.riskCategory}
                        </span>
                    </div>

                    <div class="risk-score-highlight">
                        <div class="score-circle" style="border-color: ${evalData.riskColor}">
                            <span class="score-val">${evalData.totalScore}%</span>
                            <span class="score-lbl">Score</span>
                        </div>
                        <div class="risk-summary-text">
                            <p class="risk-status-line"><strong>Status:</strong> ${evalData.riskStatusText}</p>
                            <p class="risk-factors">
                                <strong>Primary Factors:</strong> 
                                ${evalData.parameterDeficits.length > 0 ? evalData.parameterDeficits.join('; ') : 'All parameters are in optimal range.'}
                            </p>
                        </div>
                    </div>

                    <div class="risk-card-metrics">
                        <div class="metric-row">
                            <span class="metric-label">Attendance (35%)</span>
                            <span class="metric-val ${s.attendance < 75 ? 'text-danger' : ''}">${s.attendance}%</span>
                        </div>
                        <div class="progress-bar-bg">
                            <div class="progress-bar-fill" style="width: ${s.attendance}%; background-color: ${s.attendance < 75 ? '#EF4444' : '#10B981'}"></div>
                        </div>

                        <div class="metric-row">
                            <span class="metric-label">Internals (35% &bull; ${s.internalMarks}/30)</span>
                            <span class="metric-val ${evalData.normalized.internal < 50 ? 'text-danger' : ''}">${evalData.normalized.internal}%</span>
                        </div>
                        <div class="progress-bar-bg">
                            <div class="progress-bar-fill" style="width: ${evalData.normalized.internal}%; background-color: ${evalData.normalized.internal < 50 ? '#EF4444' : '#3B82F6'}"></div>
                        </div>

                        <div class="metric-row">
                            <span class="metric-label">Assignments (20%)</span>
                            <span class="metric-val">${s.assignmentCompletion}%</span>
                        </div>
                        <div class="progress-bar-bg">
                            <div class="progress-bar-fill" style="width: ${s.assignmentCompletion}%; background-color: #6366F1"></div>
                        </div>

                        <div class="metric-row">
                            <span class="metric-label">Quiz (10% &bull; ${s.quizMarks}/10)</span>
                            <span class="metric-val">${evalData.normalized.quiz}%</span>
                        </div>
                        <div class="progress-bar-bg">
                            <div class="progress-bar-fill" style="width: ${evalData.normalized.quiz}%; background-color: #8B5CF6"></div>
                        </div>
                    </div>

                    <div class="risk-card-recommendations">
                        <h6><i class="fa-solid fa-lightbulb"></i> Recommended Action:</h6>
                        <ul class="recommendation-list-mini">
                            ${evalData.recommendations.slice(0, 2).map(r => `<li><i class="fa-solid ${r.icon}"></i> ${r.action}</li>`).join('')}
                        </ul>
                    </div>

                    <div class="risk-card-footer">
                        <button class="btn btn-secondary btn-sm w-100" onclick="StudentsModule.openProfileModal('${s.regNo}')">
                            <i class="fa-solid fa-chart-line"></i> View Comprehensive Profile
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    },

    /**
     * Render Attendance Monitoring View
     */
    renderAttendanceModule() {
        const defaultersTbody = document.getElementById('attendance-defaulters-body');
        const filterVal = document.getElementById('attendance-status-filter')?.value || 'ALL';
        const searchVal = document.getElementById('attendance-search-input')?.value.trim().toLowerCase() || '';

        const students = StorageService.getStudents();
        const evaluated = students.map(s => RiskEngine.evaluateStudent(s));

        // Filter defaulters or all depending on filter
        const filtered = evaluated.filter(e => {
            const matchesSearch = !searchVal || 
                e.student.name.toLowerCase().includes(searchVal) ||
                e.student.regNo.toLowerCase().includes(searchVal);

            let matchesStatus = true;
            if (filterVal === 'CRITICAL') matchesStatus = e.student.attendance < 65;
            else if (filterVal === 'WARNING') matchesStatus = e.student.attendance >= 65 && e.student.attendance < 75;
            else if (filterVal === 'SATISFACTORY') matchesStatus = e.student.attendance >= 75;
            else if (filterVal === 'DEFAULTERS') matchesStatus = e.student.attendance < 75;

            return matchesSearch && matchesStatus;
        });

        if (defaultersTbody) {
            if (filtered.length === 0) {
                defaultersTbody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-muted">No attendance records match the selected criteria.</td></tr>`;
                return;
            }

            defaultersTbody.innerHTML = filtered.map(e => {
                const s = e.student;
                let statusBadge = '';
                let eligibilityBadge = '';

                if (s.attendance < 65) {
                    statusBadge = `<span class="badge badge-danger"><i class="fa-solid fa-triangle-exclamation"></i> Critical (${s.attendance}%)</span>`;
                    eligibilityBadge = `<span class="badge badge-danger">Debarred / Critical</span>`;
                } else if (s.attendance < 75) {
                    statusBadge = `<span class="badge badge-warning"><i class="fa-solid fa-clock"></i> Warning (${s.attendance}%)</span>`;
                    eligibilityBadge = `<span class="badge badge-warning">Condonation Required</span>`;
                } else {
                    statusBadge = `<span class="badge badge-success"><i class="fa-solid fa-check"></i> Satisfactory (${s.attendance}%)</span>`;
                    eligibilityBadge = `<span class="badge badge-success">Eligible</span>`;
                }

                // Calculate classes required to attain 75% assuming a 60-class semester
                const totalClasses = 60;
                const attended = Math.round((s.attendance / 100) * totalClasses);
                const neededFor75 = Math.max(0, Math.ceil((0.75 * totalClasses) - attended));

                return `
                    <tr>
                        <td>
                            <strong>${this.escapeHtml(s.name)}</strong>
                            <div class="text-muted small">${s.regNo}</div>
                        </td>
                        <td>${this.escapeHtml(s.department)}</td>
                        <td>Sem ${s.semester}</td>
                        <td>${statusBadge}</td>
                        <td>${eligibilityBadge}</td>
                        <td>${s.attendance < 75 ? `<span class="text-danger font-weight-bold">+${neededFor75} Lectures</span>` : '<span class="text-success">&check; Compliant</span>'}</td>
                        <td>
                            <button class="btn btn-outline-primary btn-xs" onclick="App.showNoticeSentNotification('${this.escapeHtml(s.name)}', '${s.regNo}')">
                                <i class="fa-solid fa-paper-plane"></i> Send Notice
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');
        }
    },

    /**
     * Populate comparison select dropdowns on Performance Analytics page
     */
    populateComparisonSelects() {
        const selectA = document.getElementById('compare-student-a');
        const selectB = document.getElementById('compare-student-b');
        if (!selectA || !selectB) return;

        const students = StorageService.getStudents();
        const optionsHtml = students.map(s => `<option value="${s.regNo}">${s.name} (${s.regNo} - ${s.department})</option>`).join('');

        selectA.innerHTML = `<option value="">-- Select First Student --</option>` + optionsHtml;
        selectB.innerHTML = `<option value="">-- Select Second Student --</option>` + optionsHtml;

        // Default to first two students if available
        if (students.length >= 2) {
            selectA.value = students[0].regNo;
            selectB.value = students[1].regNo;
            this.handleStudentComparison();
        }

        selectA.addEventListener('change', () => this.handleStudentComparison());
        selectB.addEventListener('change', () => this.handleStudentComparison());
    },

    /**
     * Perform Student Comparison analysis and render chart/table
     */
    handleStudentComparison() {
        const selectA = document.getElementById('compare-student-a');
        const selectB = document.getElementById('compare-student-b');
        const container = document.getElementById('comparison-results-container');
        if (!selectA || !selectB || !container) return;

        const regA = selectA.value;
        const regB = selectB.value;

        if (!regA || !regB) {
            container.innerHTML = `<p class="text-muted text-center py-4">Please select two students to compare their academic risk indicators side-by-side.</p>`;
            return;
        }

        const students = StorageService.getStudents();
        const studentA = students.find(s => s.regNo === regA);
        const studentB = students.find(s => s.regNo === regB);

        if (!studentA || !studentB) return;

        const evalA = RiskEngine.evaluateStudent(studentA);
        const evalB = RiskEngine.evaluateStudent(studentB);

        container.innerHTML = `
            <div class="comparison-grid">
                <div class="compare-card">
                    <div class="compare-header">
                        <h4>${this.escapeHtml(studentA.name)}</h4>
                        <span class="badge ${evalA.riskBadgeClass}">${evalA.riskCategory}</span>
                    </div>
                    <div class="compare-score-box" style="border-left: 4px solid ${evalA.riskColor}">
                        <div class="large-score">${evalA.totalScore}%</div>
                        <div class="score-desc">Overall Risk Score</div>
                    </div>
                    <table class="table table-sm mt-3">
                        <tr><td>Attendance (35%)</td><td><strong>${studentA.attendance}%</strong></td></tr>
                        <tr><td>Internals (35%)</td><td><strong>${studentA.internalMarks}/30</strong> (${evalA.normalized.internal}%)</td></tr>
                        <tr><td>Assignments (20%)</td><td><strong>${studentA.assignmentCompletion}%</strong></td></tr>
                        <tr><td>Quiz Marks (10%)</td><td><strong>${studentA.quizMarks}/10</strong> (${evalA.normalized.quiz}%)</td></tr>
                    </table>
                </div>

                <div class="compare-card">
                    <div class="compare-header">
                        <h4>${this.escapeHtml(studentB.name)}</h4>
                        <span class="badge ${evalB.riskBadgeClass}">${evalB.riskCategory}</span>
                    </div>
                    <div class="compare-score-box" style="border-left: 4px solid ${evalB.riskColor}">
                        <div class="large-score">${evalB.totalScore}%</div>
                        <div class="score-desc">Overall Risk Score</div>
                    </div>
                    <table class="table table-sm mt-3">
                        <tr><td>Attendance (35%)</td><td><strong>${studentB.attendance}%</strong></td></tr>
                        <tr><td>Internals (35%)</td><td><strong>${studentB.internalMarks}/30</strong> (${evalB.normalized.internal}%)</td></tr>
                        <tr><td>Assignments (20%)</td><td><strong>${studentB.assignmentCompletion}%</strong></td></tr>
                        <tr><td>Quiz Marks (10%)</td><td><strong>${studentB.quizMarks}/10</strong> (${evalB.normalized.quiz}%)</td></tr>
                    </table>
                </div>
            </div>
        `;

        // Update Comparison Chart in charts.js
        if (window.ChartsService && ChartsService.updateComparisonChart) {
            ChartsService.updateComparisonChart(evalA, evalB);
        }
    },

    /**
     * Open Student Add/Edit Modal
     * @param {string|null} regNo If provided, opens in Edit mode
     */
    openStudentModal(regNo = null) {
        this.currentEditRegNo = regNo;
        const modal = document.getElementById('student-modal');
        const modalTitle = document.getElementById('student-modal-title');
        const form = document.getElementById('student-modal-form');
        const regInput = document.getElementById('student-reg-no');

        if (!modal || !form) return;

        this.clearFormErrors();

        if (regNo) {
            // Edit Mode
            const students = StorageService.getStudents();
            const student = students.find(s => s.regNo === regNo);
            if (!student) return;

            modalTitle.innerHTML = `<i class="fa-solid fa-user-pen"></i> Edit Student Details`;
            document.getElementById('student-name').value = student.name;
            regInput.value = student.regNo;
            regInput.disabled = true; // Primary key cannot be altered
            document.getElementById('student-dept').value = student.department;
            document.getElementById('student-semester').value = student.semester;
            document.getElementById('student-attendance').value = student.attendance;
            document.getElementById('student-internals').value = student.internalMarks;
            document.getElementById('student-assignments').value = student.assignmentCompletion;
            document.getElementById('student-quiz').value = student.quizMarks;
        } else {
            // Add Mode
            modalTitle.innerHTML = `<i class="fa-solid fa-user-plus"></i> Add New Student`;
            form.reset();
            regInput.disabled = false;
        }

        this.updateFormScorePreview();
        modal.classList.add('active');
    },

    /**
     * Close a modal by its ID
     */
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    },

    /**
     * Form score live calculation preview in modal
     */
    updateFormScorePreview() {
        const att = Number(document.getElementById('student-attendance')?.value) || 0;
        const intMarks = Number(document.getElementById('student-internals')?.value) || 0;
        const assign = Number(document.getElementById('student-assignments')?.value) || 0;
        const quiz = Number(document.getElementById('student-quiz')?.value) || 0;

        const dummy = {
            attendance: att,
            internalMarks: intMarks,
            assignmentCompletion: assign,
            quizMarks: quiz
        };

        const evalData = RiskEngine.evaluateStudent(dummy);

        const previewScore = document.getElementById('form-score-preview');
        const previewBadge = document.getElementById('form-risk-preview');

        if (previewScore) previewScore.textContent = `${evalData.totalScore}%`;
        if (previewBadge) {
            previewBadge.textContent = evalData.riskCategory;
            previewBadge.className = `badge ${evalData.riskBadgeClass}`;
        }
    },

    /**
     * Handle Form Submission with Comprehensive Client-side Validation
     */
    handleFormSubmit(e) {
        e.preventDefault();
        this.clearFormErrors();

        const nameInput = document.getElementById('student-name');
        const regInput = document.getElementById('student-reg-no');
        const deptInput = document.getElementById('student-dept');
        const semInput = document.getElementById('student-semester');
        const attInput = document.getElementById('student-attendance');
        const intInput = document.getElementById('student-internals');
        const assignInput = document.getElementById('student-assignments');
        const quizInput = document.getElementById('student-quiz');

        let isValid = true;

        // Name Validation
        const nameVal = nameInput.value.trim();
        if (!nameVal || nameVal.length < 2) {
            this.showFieldError('student-name', 'Please provide a valid student full name (min 2 characters).');
            isValid = false;
        }

        // Reg No Validation
        const regVal = regInput.value.trim().toUpperCase();
        const regRegex = /^[A-Z0-9_-]{4,20}$/;
        if (!regVal || !regRegex.test(regVal)) {
            this.showFieldError('student-reg-no', 'Reg number must be 4-20 alphanumeric characters (e.g. REG2024CS101).');
            isValid = false;
        } else if (!this.currentEditRegNo) {
            // Check uniqueness on new addition
            const existing = StorageService.getStudents().find(s => s.regNo.toUpperCase() === regVal);
            if (existing) {
                this.showFieldError('student-reg-no', 'Registration number already exists in system.');
                isValid = false;
            }
        }

        // Department Validation
        if (!deptInput.value) {
            this.showFieldError('student-dept', 'Please select an academic department.');
            isValid = false;
        }

        // Semester Validation
        const semVal = parseInt(semInput.value, 10);
        if (isNaN(semVal) || semVal < 1 || semVal > 8) {
            this.showFieldError('student-semester', 'Semester must be between 1 and 8.');
            isValid = false;
        }

        // Attendance (0 - 100)
        const attVal = parseFloat(attInput.value);
        if (isNaN(attVal) || attVal < 0 || attVal > 100) {
            this.showFieldError('student-attendance', 'Attendance must be between 0 and 100%.');
            isValid = false;
        }

        // Internal Marks (0 - 30)
        const intVal = parseFloat(intInput.value);
        if (isNaN(intVal) || intVal < 0 || intVal > 30) {
            this.showFieldError('student-internals', 'Internal Marks must be between 0 and 30.');
            isValid = false;
        }

        // Assignment Completion (0 - 100)
        const assignVal = parseFloat(assignInput.value);
        if (isNaN(assignVal) || assignVal < 0 || assignVal > 100) {
            this.showFieldError('student-assignments', 'Assignment completion must be between 0 and 100%.');
            isValid = false;
        }

        // Quiz Marks (0 - 10)
        const quizVal = parseFloat(quizInput.value);
        if (isNaN(quizVal) || quizVal < 0 || quizVal > 10) {
            this.showFieldError('student-quiz', 'Quiz marks must be between 0 and 10.');
            isValid = false;
        }

        if (!isValid) return;

        // Prepare student object
        const studentData = {
            name: nameVal,
            regNo: this.currentEditRegNo ? this.currentEditRegNo : regVal,
            department: deptInput.value,
            semester: semVal,
            attendance: attVal,
            internalMarks: intVal,
            assignmentCompletion: assignVal,
            quizMarks: quizVal,
            lastUpdated: new Date().toISOString()
        };

        const students = StorageService.getStudents();

        if (this.currentEditRegNo) {
            // Update existing
            const index = students.findIndex(s => s.regNo === this.currentEditRegNo);
            if (index !== -1) {
                students[index] = studentData;
                StorageService.saveStudents(students);
                const evalData = RiskEngine.evaluateStudent(studentData);
                StorageService.addActivity(
                    "Student Record Updated",
                    `${studentData.name} (${studentData.regNo}) updated. Risk: ${evalData.riskCategory} (${evalData.totalScore}%)`,
                    "info"
                );
                App.showToast(`Student record for ${studentData.name} updated successfully!`, 'success');
            }
        } else {
            // Add new
            students.unshift(studentData);
            StorageService.saveStudents(students);
            const evalData = RiskEngine.evaluateStudent(studentData);
            const actType = evalData.riskCategory === "High Risk" ? "danger" : "success";
            StorageService.addActivity(
                "New Student Enrolled",
                `${studentData.name} (${studentData.regNo}) enrolled in ${studentData.department}. Risk: ${evalData.riskCategory}`,
                actType
            );
            App.showToast(`New student ${studentData.name} enrolled successfully!`, 'success');
        }

        this.closeModal('student-modal');
        App.refreshAllViews();
    },

    /**
     * Show validation error for a specific form field
     */
    showFieldError(fieldId, message) {
        const input = document.getElementById(fieldId);
        if (input) {
            input.classList.add('is-invalid');
            const errorElem = document.getElementById(`${fieldId}-error`);
            if (errorElem) {
                errorElem.textContent = message;
                errorElem.style.display = 'block';
            }
        }
    },

    /**
     * Reset all validation errors
     */
    clearFormErrors() {
        document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
        document.querySelectorAll('.form-feedback').forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
    },

    /**
     * Delete student action with confirmation modal
     */
    handleDelete(regNo, name) {
        App.showConfirmModal({
            title: 'Delete Student Record',
            message: `Are you sure you want to delete the record for <strong>${name}</strong> (${regNo})? This action cannot be undone.`,
            confirmText: 'Delete Record',
            confirmButtonClass: 'btn-danger',
            onConfirm: () => {
                const students = StorageService.getStudents();
                const filtered = students.filter(s => s.regNo !== regNo);
                StorageService.saveStudents(filtered);
                StorageService.addActivity(
                    "Student Record Deleted",
                    `Student ${name} (${regNo}) was removed from the registry.`,
                    "warning"
                );
                App.showToast(`Student ${name} removed from registry.`, 'warning');
                App.refreshAllViews();
            }
        });
    },

    /**
     * Open comprehensive Risk Profile Modal for a given student
     */
    openProfileModal(regNo) {
        const modal = document.getElementById('profile-modal');
        const container = document.getElementById('profile-modal-content');
        if (!modal || !container) return;

        const students = StorageService.getStudents();
        const student = students.find(s => s.regNo === regNo);
        if (!student) return;

        const evalData = RiskEngine.evaluateStudent(student);

        container.innerHTML = `
            <div class="profile-header-banner" style="background: linear-gradient(135deg, #1C2541 0%, #0B132B 100%);">
                <div class="profile-avatar-large">${student.name.charAt(0)}</div>
                <div class="profile-title-block">
                    <h2>${this.escapeHtml(student.name)}</h2>
                    <p class="profile-subline">
                        <span><i class="fa-solid fa-id-card"></i> ${student.regNo}</span> &bull; 
                        <span><i class="fa-solid fa-building-columns"></i> ${student.department}</span> &bull; 
                        <span><i class="fa-solid fa-graduation-cap"></i> Semester ${student.semester}</span>
                    </p>
                </div>
                <div class="profile-risk-badge-large">
                    <span class="badge ${evalData.riskBadgeClass} badge-lg">
                        <i class="fa-solid ${evalData.riskIcon}"></i> ${evalData.riskCategory}
                    </span>
                    <div class="profile-risk-score">${evalData.totalScore}%</div>
                </div>
            </div>

            <div class="profile-body-content">
                <!-- Mathematical Breakdown Card -->
                <div class="detail-section">
                    <h4 class="section-title"><i class="fa-solid fa-calculator"></i> Weighted Scoring Model Computation</h4>
                    <p class="text-muted small">
                        Formula: <code>(Attendance &times; 0.35) + (Internals% &times; 0.35) + (Assignments% &times; 0.20) + (Quiz% &times; 0.10)</code>
                    </p>
                    
                    <div class="table-responsive">
                        <table class="table table-bordered profile-calc-table">
                            <thead>
                                <tr>
                                    <th>Evaluation Parameter</th>
                                    <th>Raw Score</th>
                                    <th>Normalized (%)</th>
                                    <th>Assigned Weight</th>
                                    <th>Weighted Contribution</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><i class="fa-solid fa-calendar-check text-primary"></i> Attendance</td>
                                    <td>${student.attendance}%</td>
                                    <td>${evalData.normalized.attendance}%</td>
                                    <td>35% (0.35)</td>
                                    <td><strong class="text-primary">+${evalData.weighted.attendance} pts</strong></td>
                                </tr>
                                <tr>
                                    <td><i class="fa-solid fa-book-open text-info"></i> Internal Assessments</td>
                                    <td>${student.internalMarks} / 30</td>
                                    <td>${evalData.normalized.internal}%</td>
                                    <td>35% (0.35)</td>
                                    <td><strong class="text-info">+${evalData.weighted.internal} pts</strong></td>
                                </tr>
                                <tr>
                                    <td><i class="fa-solid fa-file-signature text-secondary"></i> Continuous Assignments</td>
                                    <td>${student.assignmentCompletion}%</td>
                                    <td>${evalData.normalized.assignment}%</td>
                                    <td>20% (0.20)</td>
                                    <td><strong class="text-secondary">+${evalData.weighted.assignment} pts</strong></td>
                                </tr>
                                <tr>
                                    <td><i class="fa-solid fa-stopwatch text-warning"></i> Quizzes & Flash Tests</td>
                                    <td>${student.quizMarks} / 10</td>
                                    <td>${evalData.normalized.quiz}%</td>
                                    <td>10% (0.10)</td>
                                    <td><strong class="text-warning">+${evalData.weighted.quiz} pts</strong></td>
                                </tr>
                                <tr class="table-total-row">
                                    <td colspan="4"><strong>Final Academic Performance Score:</strong></td>
                                    <td><strong style="color: ${evalData.riskColor}; font-size: 1.15rem;">${evalData.totalScore} / 100</strong></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Analytical Diagnosis -->
                <div class="detail-section">
                    <h4 class="section-title"><i class="fa-solid fa-stethoscope"></i> Analytical Diagnosis & Status</h4>
                    <div class="alert-box alert-${evalData.riskCategory === 'High Risk' ? 'danger' : (evalData.riskCategory === 'Medium Risk' ? 'warning' : 'success')}">
                        <i class="fa-solid ${evalData.riskIcon}"></i>
                        <div>
                            <strong>${evalData.riskStatusText}</strong>
                            <p class="mb-0 mt-1">${evalData.explanation}</p>
                        </div>
                    </div>
                </div>

                <!-- Dynamic Improvement Plan -->
                <div class="detail-section">
                    <h4 class="section-title"><i class="fa-solid fa-route"></i> Prescribed Improvement Plan & Actions</h4>
                    <div class="recommendations-container">
                        ${evalData.recommendations.map(r => `
                            <div class="rec-item">
                                <div class="rec-icon-box"><i class="fa-solid ${r.icon}"></i></div>
                                <div class="rec-text-box">
                                    <strong>${r.area}</strong>
                                    <p>${r.action}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Action Footer -->
                <div class="modal-footer-actions">
                    <button class="btn btn-secondary" onclick="StudentsModule.closeModal('profile-modal')">Close</button>
                    <button class="btn btn-outline-primary" onclick="StudentsModule.openStudentModal('${student.regNo}'); StudentsModule.closeModal('profile-modal');">
                        <i class="fa-solid fa-pen-to-square"></i> Edit Details
                    </button>
                    <button class="btn btn-primary" onclick="ReportsModule.printIndividualProfile('${student.regNo}')">
                        <i class="fa-solid fa-print"></i> Print Academic Profile
                    </button>
                </div>
            </div>
        `;

        modal.classList.add('active');
    },

    /**
     * Escape HTML helper to prevent XSS
     */
    escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
};

window.StudentsModule = StudentsModule;
