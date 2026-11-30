/**
 * ACADEMIC RISK RADAR - CSV Import & Automated Risk Analysis Module
 * Handles CSV file upload (drag & drop / browse), validation, template download,
 * RiskEngine evaluation, summary dashboard rendering, and StorageService integration.
 */

const CsvImportModule = {
    parsedStudents: [],
    analyzedResults: [],
    importChartInstance: null,

    // Required column definitions with accepted header aliases
    REQUIRED_COLUMNS: [
        { key: 'name', label: 'Student Name', aliases: ['student name', 'name'] },
        { key: 'regNo', label: 'Registration Number', aliases: ['registration number', 'reg no', 'regno', 'registration no'] },
        { key: 'department', label: 'Department', aliases: ['department', 'dept'] },
        { key: 'semester', label: 'Semester', aliases: ['semester', 'sem'] },
        { key: 'attendance', label: 'Attendance (%)', aliases: ['attendance (%)', 'attendance'] },
        { key: 'internalMarks', label: 'Internal Marks (out of 30)', aliases: ['internal marks (out of 30)', 'internal marks (/30)', 'internal marks', 'internals'] },
        { key: 'assignmentCompletion', label: 'Assignment Completion (%)', aliases: ['assignment completion (%)', 'assignments (%)', 'assignment completion'] },
        { key: 'quizMarks', label: 'Quiz Marks (out of 10)', aliases: ['quiz marks (out of 10)', 'quiz marks (/10)', 'quiz marks', 'quiz'] }
    ],

    init() {
        this.bindEvents();
    },

    bindEvents() {
        // Open modal buttons
        document.querySelectorAll('.btn-import-csv-trigger').forEach(btn => {
            btn.addEventListener('click', () => this.openModal());
        });

        const dropzone = document.getElementById('csv-dropzone');
        const fileInput = document.getElementById('csv-file-input');
        const browseBtn = document.getElementById('btn-browse-csv');
        const clearFileBtn = document.getElementById('btn-clear-csv-file');
        const templateBtn = document.getElementById('btn-download-csv-template');
        const confirmBtn = document.getElementById('btn-confirm-csv-import');
        const importAnotherBtn = document.getElementById('btn-import-another-csv');
        const exportBtn = document.getElementById('btn-export-imported-csv');
        const viewStudentsBtn = document.getElementById('btn-view-imported-students');
        const resultSearch = document.getElementById('csv-result-search');
        const resultFilter = document.getElementById('csv-result-risk-filter');

        if (browseBtn && fileInput) {
            browseBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                fileInput.click();
            });
        }

        if (dropzone && fileInput) {
            dropzone.addEventListener('click', (e) => {
                if (!e.target.closest('button')) {
                    fileInput.click();
                }
            });

            dropzone.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropzone.classList.add('drag-over');
            });

            dropzone.addEventListener('dragleave', () => {
                dropzone.classList.remove('drag-over');
            });

            dropzone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropzone.classList.remove('drag-over');
                if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                    this.handleFileSelection(e.dataTransfer.files[0]);
                }
            });

            fileInput.addEventListener('change', (e) => {
                if (e.target.files && e.target.files.length > 0) {
                    this.handleFileSelection(e.target.files[0]);
                }
            });
        }

        if (clearFileBtn) {
            clearFileBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.resetUploadState();
            });
        }

        if (templateBtn) {
            templateBtn.addEventListener('click', () => this.downloadSampleTemplate());
        }

        // Update confirmation summary when import mode changes
        document.querySelectorAll('input[name="csv-import-mode"]').forEach(radio => {
            radio.addEventListener('change', () => {
                if (this.parsedStudents.length > 0) {
                    this.showConfirmationPreview();
                }
            });
        });

        if (confirmBtn) {
            confirmBtn.addEventListener('click', () => this.executeImportAndAnalyze());
        }

        if (importAnotherBtn) {
            importAnotherBtn.addEventListener('click', () => this.resetModalToUpload());
        }

        if (exportBtn) {
            exportBtn.addEventListener('click', () => ReportsModule.exportToCSV());
        }

        if (viewStudentsBtn) {
            viewStudentsBtn.addEventListener('click', () => {
                StudentsModule.closeModal('csv-import-modal');
                App.switchView('students');
            });
        }

        if (resultSearch) {
            resultSearch.addEventListener('input', () => this.renderResultsTable());
        }

        if (resultFilter) {
            resultFilter.addEventListener('change', () => this.renderResultsTable());
        }
    },

    openModal() {
        this.resetModalToUpload();
        const modal = document.getElementById('csv-import-modal');
        if (modal) modal.classList.add('active');
    },

    resetModalToUpload() {
        this.resetUploadState();
        this.analyzedResults = [];
        const uploadStep = document.getElementById('csv-upload-step');
        const resultsStep = document.getElementById('csv-results-step');
        const uploadFooter = document.getElementById('csv-footer-upload-actions');
        const resultFooter = document.getElementById('csv-footer-result-actions');

        if (uploadStep) uploadStep.style.display = 'block';
        if (resultsStep) resultsStep.style.display = 'none';
        if (uploadFooter) uploadFooter.style.display = 'flex';
        if (resultFooter) resultFooter.style.display = 'none';
    },

    resetUploadState() {
        this.parsedStudents = [];
        const fileInput = document.getElementById('csv-file-input');
        const selectedPill = document.getElementById('csv-selected-file');
        const errorBox = document.getElementById('csv-error-box');
        const confirmBox = document.getElementById('csv-confirm-box');

        if (fileInput) fileInput.value = '';
        if (selectedPill) selectedPill.style.display = 'none';
        if (errorBox) errorBox.style.display = 'none';
        if (confirmBox) confirmBox.style.display = 'none';
    },

    /**
     * Download Sample CSV Template
     */
    downloadSampleTemplate() {
        const headers = [
            'Student Name',
            'Registration Number',
            'Department',
            'Semester',
            'Attendance (%)',
            'Internal Marks (out of 30)',
            'Assignment Completion (%)',
            'Quiz Marks (out of 10)'
        ];

        const sampleRows = [
            ['Neha Kulkarni', 'REG2024CS101', 'Computer Science', 4, 91, 26, 92, 9],
            ['Arjun Nair', 'REG2024IT102', 'Information Technology', 4, 71, 18, 68, 6],
            ['Riya Das', 'REG2024EC103', 'Electronics & Comm', 6, 49, 10, 42, 3],
            ['Karan Malhotra', 'REG2024DS104', 'Data Science', 4, 83, 22, 85, 8],
            ['Simran Kaur', 'REG2024ME105', 'Mechanical Engg', 2, 58, 12, 50, 4]
        ];

        const csvContent = '\uFEFF' + [headers.join(','), ...sampleRows.map(r => r.join(','))].join('\r\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = 'academic_risk_radar_sample_template.csv';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        App.showToast('Sample CSV template downloaded!', 'info');
    },

    /**
     * Handle selected or dropped file
     */
    handleFileSelection(file) {
        this.resetUploadState();

        if (!file.name.toLowerCase().endsWith('.csv')) {
            this.showValidationErrors(['Invalid file format. Please upload a valid .csv file.']);
            return;
        }

        const selectedPill = document.getElementById('csv-selected-file');
        const filenameDisplay = document.getElementById('csv-filename-display');
        if (selectedPill && filenameDisplay) {
            filenameDisplay.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
            selectedPill.style.display = 'inline-flex';
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            this.parseAndValidateCSV(e.target.result);
        };
        reader.onerror = () => {
            this.showValidationErrors(['Unable to read the selected file. Please try again.']);
        };
        reader.readAsText(file);
    },

    /**
     * Parse a single CSV line handling quoted values
     */
    parseCSVLine(line) {
        const result = [];
        let current = '';
        let inQuotes = false;

        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (ch === '"') {
                if (inQuotes && line[i + 1] === '"') {
                    current += '"';
                    i++;
                } else {
                    inQuotes = !inQuotes;
                }
            } else if (ch === ',' && !inQuotes) {
                result.push(current.trim());
                current = '';
            } else {
                current += ch;
            }
        }
        result.push(current.trim());
        return result;
    },

    /**
     * Parse and validate entire CSV content
     */
    parseAndValidateCSV(rawText) {
        const cleanText = rawText.replace(/^\uFEFF/, '').trim();
        if (!cleanText) {
            this.showValidationErrors(['The uploaded CSV file is empty.']);
            return;
        }

        const lines = cleanText.split(/\r?\n/).filter(line => line.trim() !== '');
        if (lines.length < 2) {
            this.showValidationErrors(['The CSV file must contain a header row and at least one student record.']);
            return;
        }

        const headers = this.parseCSVLine(lines[0]).map(h => h.toLowerCase().trim());
        const columnIndexMap = {};
        const missingColumns = [];

        this.REQUIRED_COLUMNS.forEach(col => {
            const idx = headers.findIndex(h => col.aliases.includes(h));
            if (idx === -1) {
                missingColumns.push(col.label);
            } else {
                columnIndexMap[col.key] = idx;
            }
        });

        if (missingColumns.length > 0) {
            this.showValidationErrors([
                `Missing required column(s): ${missingColumns.join(', ')}.`,
                'Please download the Sample CSV Template to verify the expected column headers.'
            ]);
            return;
        }

        const errors = [];
        const validStudents = [];
        const seenRegNos = new Set();

        for (let i = 1; i < lines.length; i++) {
            const rowNum = i + 1;
            const cells = this.parseCSVLine(lines[i]);

            const name = (cells[columnIndexMap.name] || '').trim();
            const regNo = (cells[columnIndexMap.regNo] || '').trim().toUpperCase();
            const department = (cells[columnIndexMap.department] || '').trim() || 'Computer Science';
            const semester = Number(cells[columnIndexMap.semester]);
            const attendance = Number(cells[columnIndexMap.attendance]);
            const internalMarks = Number(cells[columnIndexMap.internalMarks]);
            const assignmentCompletion = Number(cells[columnIndexMap.assignmentCompletion]);
            const quizMarks = Number(cells[columnIndexMap.quizMarks]);

            if (!name) {
                errors.push(`Row ${rowNum}: Student Name is missing.`);
                continue;
            }
            if (!regNo) {
                errors.push(`Row ${rowNum} (${name}): Registration Number is missing.`);
                continue;
            }
            if (seenRegNos.has(regNo)) {
                errors.push(`Row ${rowNum} (${name}): Duplicate Registration Number "${regNo}" found in CSV.`);
                continue;
            }
            seenRegNos.add(regNo);

            if (isNaN(semester) || semester < 1 || semester > 8) {
                errors.push(`Row ${rowNum} (${name}): Semester must be between 1 and 8.`);
            }
            if (isNaN(attendance) || attendance < 0 || attendance > 100) {
                errors.push(`Row ${rowNum} (${name}): Attendance must be between 0 and 100%.`);
            }
            if (isNaN(internalMarks) || internalMarks < 0 || internalMarks > 30) {
                errors.push(`Row ${rowNum} (${name}): Internal Marks must be between 0 and 30.`);
            }
            if (isNaN(assignmentCompletion) || assignmentCompletion < 0 || assignmentCompletion > 100) {
                errors.push(`Row ${rowNum} (${name}): Assignment Completion must be between 0 and 100%.`);
            }
            if (isNaN(quizMarks) || quizMarks < 0 || quizMarks > 10) {
                errors.push(`Row ${rowNum} (${name}): Quiz Marks must be between 0 and 10.`);
            }

            if (errors.length === 0 || !errors.some(err => err.startsWith(`Row ${rowNum}`))) {
                validStudents.push({
                    name,
                    regNo,
                    department,
                    semester: Math.round(semester),
                    attendance: parseFloat(attendance.toFixed(2)),
                    internalMarks: parseFloat(internalMarks.toFixed(2)),
                    assignmentCompletion: parseFloat(assignmentCompletion.toFixed(2)),
                    quizMarks: parseFloat(quizMarks.toFixed(2)),
                    lastUpdated: new Date().toISOString()
                });
            }
        }

        if (errors.length > 0) {
            this.showValidationErrors(errors);
            return;
        }

        this.parsedStudents = validStudents;
        this.showConfirmationPreview();
    },

    showValidationErrors(errors) {
        const errorBox = document.getElementById('csv-error-box');
        const errorList = document.getElementById('csv-error-list');
        const confirmBox = document.getElementById('csv-confirm-box');

        if (confirmBox) confirmBox.style.display = 'none';
        if (errorBox && errorList) {
            errorList.innerHTML = errors.map(err => `<li>${StudentsModule.escapeHtml(err)}</li>`).join('');
            errorBox.style.display = 'block';
        }
    },

    showConfirmationPreview() {
        const confirmBox = document.getElementById('csv-confirm-box');
        const confirmTitle = document.getElementById('csv-confirm-title');
        const confirmSummary = document.getElementById('csv-confirm-summary');
        const errorBox = document.getElementById('csv-error-box');

        if (errorBox) errorBox.style.display = 'none';
        if (!confirmBox) return;

        const mode = document.querySelector('input[name="csv-import-mode"]:checked')?.value || 'merge';
        const existingStudents = StorageService.getStudents();
        const existingRegNos = new Set(existingStudents.map(s => s.regNo.toUpperCase()));

        if (mode === 'replace') {
            confirmTitle.textContent = `${this.parsedStudents.length} Valid Student Records Ready`;
            confirmSummary.textContent = `Replace Mode: All ${existingStudents.length} existing records will be replaced with these ${this.parsedStudents.length} imported records.`;
        } else {
            const updateCount = this.parsedStudents.filter(s => existingRegNos.has(s.regNo.toUpperCase())).length;
            const addCount = this.parsedStudents.length - updateCount;
            confirmTitle.textContent = `${this.parsedStudents.length} Valid Student Records Ready`;
            confirmSummary.textContent = `Merge Mode: ${addCount} new student(s) will be added and ${updateCount} existing student(s) will be updated.`;
        }

        confirmBox.style.display = 'flex';
    },

    /**
     * Save imported records to StorageService, evaluate with RiskEngine, and display results
     */
    executeImportAndAnalyze() {
        if (this.parsedStudents.length === 0) return;

        const mode = document.querySelector('input[name="csv-import-mode"]:checked')?.value || 'merge';
        let finalStudents = [];

        if (mode === 'replace') {
            finalStudents = [...this.parsedStudents];
        } else {
            const existing = StorageService.getStudents();
            const mapByRegNo = new Map();
            existing.forEach(s => mapByRegNo.set(s.regNo.toUpperCase(), s));
            this.parsedStudents.forEach(s => mapByRegNo.set(s.regNo.toUpperCase(), s));
            finalStudents = Array.from(mapByRegNo.values());
        }

        StorageService.saveStudents(finalStudents);

        // Analyze every imported student using the existing RiskEngine
        this.analyzedResults = this.parsedStudents.map(student => RiskEngine.evaluateStudent(student));

        const highRiskCount = this.analyzedResults.filter(r => r.riskCategory === 'High Risk').length;
        StorageService.addActivity(
            'CSV Batch Imported',
            `Imported ${this.parsedStudents.length} student(s) via CSV (${mode.toUpperCase()} mode). ${highRiskCount} flagged as High Risk.`,
            highRiskCount > 0 ? 'warning' : 'success'
        );

        // Sync entire application
        App.refreshAllViews();
        App.showToast(`Successfully imported and analyzed ${this.parsedStudents.length} student records!`, 'success');

        this.renderImportResultsDashboard();
    },

    /**
     * Render Step 2: Import Analysis Summary Dashboard
     */
    renderImportResultsDashboard() {
        document.getElementById('csv-upload-step').style.display = 'none';
        document.getElementById('csv-results-step').style.display = 'block';
        document.getElementById('csv-footer-upload-actions').style.display = 'none';
        document.getElementById('csv-footer-result-actions').style.display = 'flex';

        const total = this.analyzedResults.length;
        const lowCount = this.analyzedResults.filter(r => r.riskCategory === 'Low Risk').length;
        const medCount = this.analyzedResults.filter(r => r.riskCategory === 'Medium Risk').length;
        const highRiskList = this.analyzedResults.filter(r => r.riskCategory === 'High Risk');

        document.getElementById('csv-stat-total').textContent = total;
        document.getElementById('csv-stat-low').textContent = lowCount;
        document.getElementById('csv-stat-med').textContent = medCount;
        document.getElementById('csv-stat-high').textContent = highRiskList.length;

        // Immediate attention banner
        const alertBanner = document.getElementById('csv-high-risk-alert');
        const alertMsg = document.getElementById('csv-high-risk-message');
        if (highRiskList.length > 0) {
            const names = highRiskList.map(r => `${r.student.name} (${r.totalScore}%)`).join(', ');
            alertMsg.textContent = `${highRiskList.length} imported student(s) require immediate academic intervention: ${names}.`;
            alertBanner.style.display = 'flex';
        } else {
            alertBanner.style.display = 'none';
        }

        // Reset search/filter
        const searchEl = document.getElementById('csv-result-search');
        const filterEl = document.getElementById('csv-result-risk-filter');
        if (searchEl) searchEl.value = '';
        if (filterEl) filterEl.value = 'ALL';

        this.renderImportChart(lowCount, medCount, highRiskList.length);
        this.renderResultsTable();
    },

    renderImportChart(lowCount, medCount, highCount) {
        const canvas = document.getElementById('chart-import-risk-distribution');
        if (!canvas) return;

        if (this.importChartInstance) {
            this.importChartInstance.destroy();
            this.importChartInstance = null;
        }

        const ctx = canvas.getContext('2d');
        this.importChartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Low Risk', 'Medium Risk', 'High Risk'],
                datasets: [{
                    data: [lowCount, medCount, highCount],
                    backgroundColor: ['#10B981', '#F59E0B', '#EF4444'],
                    borderColor: '#FFFFFF',
                    borderWidth: 3,
                    hoverOffset: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '65%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            boxWidth: 12,
                            padding: 12,
                            font: { family: "'Inter', sans-serif", size: 11, weight: '500' }
                        }
                    }
                }
            }
        });
    },

    renderResultsTable() {
        const tbody = document.getElementById('csv-results-table-body');
        if (!tbody) return;

        const query = (document.getElementById('csv-result-search')?.value || '').trim().toLowerCase();
        const riskFilter = document.getElementById('csv-result-risk-filter')?.value || 'ALL';

        const filtered = this.analyzedResults.filter(item => {
            const matchesSearch = !query ||
                item.student.name.toLowerCase().includes(query) ||
                item.student.regNo.toLowerCase().includes(query);
            const normalizedCat = item.riskCategory.toUpperCase().replace(/\s+/g, '_');
            const matchesRisk = riskFilter === 'ALL' || normalizedCat === riskFilter;
            return matchesSearch && matchesRisk;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-3">No imported students match your search/filter.</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map(item => {
            const s = item.student;
            const primaryRec = item.recommendations[0] ? item.recommendations[0].action : 'Continue consistent performance.';
            return `
                <tr>
                    <td>
                        <div class="student-info">
                            <span class="student-name">${StudentsModule.escapeHtml(s.name)}</span>
                            <span class="student-reg">${StudentsModule.escapeHtml(s.regNo)}</span>
                        </div>
                    </td>
                    <td>${StudentsModule.escapeHtml(s.department)} <small class="text-muted">(Sem ${s.semester})</small></td>
                    <td><strong>${item.totalScore}%</strong></td>
                    <td>
                        <span class="badge ${item.riskBadgeClass}">
                            <i class="fa-solid ${item.riskIcon}"></i> ${item.riskCategory}
                        </span>
                    </td>
                    <td><small>${StudentsModule.escapeHtml(primaryRec)}</small></td>
                </tr>
            `;
        }).join('');
    }
};

window.CsvImportModule = CsvImportModule;
