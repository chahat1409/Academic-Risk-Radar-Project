/**
 * ACADEMIC RISK RADAR - Master Application Orchestrator
 * Controls navigation, views synchronization, notifications, modals, and telemetry.
 */

const App = {
    activeView: 'dashboard',

    /**
     * Entry point on DOMContentLoaded
     */
    init() {
        this.initCurrentDate();
        this.initNavigation();
        this.initSidebarToggle();
        this.initNotifications();
        this.initGlobalSearch();
        this.initResetDataButton();
        this.initRiskAnalysisFilterPills();
        this.initAttendanceFilters();

        // Initialize submodules
        StudentsModule.init();
        ChartsService.initAll();
        ReportsModule.init();
        if (window.CsvImportModule) CsvImportModule.init();

        // Refresh all data views
        this.refreshAllViews();

        console.log("Academic Risk Radar initialized successfully.");
    },

    /**
     * Format and display live current date in topbar
     */
    initCurrentDate() {
        const dateElement = document.getElementById('current-date-display');
        if (!dateElement) return;

        const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
        const now = new Date();
        dateElement.textContent = now.toLocaleDateString('en-US', options);
    },

    /**
     * SPA Tab / View Navigation
     */
    initNavigation() {
        const navLinks = document.querySelectorAll('.nav-link[data-view]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetView = link.getAttribute('data-view');
                this.switchView(targetView);
            });
        });

        // Quick navigation buttons (e.g. from Dashboard cards)
        document.querySelectorAll('[data-nav-target]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetView = btn.getAttribute('data-nav-target');
                if (targetView) this.switchView(targetView);
            });
        });

        // Handle browser URL hash on initial load
        const initialHash = window.location.hash.replace('#', '');
        if (initialHash && document.getElementById(`view-${initialHash}`)) {
            this.switchView(initialHash);
        } else {
            this.switchView('dashboard');
        }

        // Listen for popstate/hashchange
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.replace('#', '');
            if (hash && document.getElementById(`view-${hash}`)) {
                this.switchView(hash);
            }
        });
    },

    /**
     * Switch current visible section view
     */
    switchView(viewId) {
        this.activeView = viewId;
        window.location.hash = viewId;

        // Update active class on nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('data-view') === viewId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Hide all view sections, show active view
        document.querySelectorAll('.view-section').forEach(section => {
            section.classList.remove('active');
        });

        const activeSection = document.getElementById(`view-${viewId}`);
        if (activeSection) {
            activeSection.classList.add('active');
        }

        // Close mobile sidebar if open
        const sidebar = document.getElementById('app-sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        if (sidebar && overlay && sidebar.classList.contains('mobile-open')) {
            sidebar.classList.remove('mobile-open');
            overlay.classList.remove('active');
        }

        // View-specific refreshes
        if (viewId === 'risk-analysis') {
            StudentsModule.renderRiskAnalysisModule();
        } else if (viewId === 'attendance') {
            StudentsModule.renderAttendanceModule();
            ChartsService.renderAttendanceDistributionChart(StorageService.getStudents());
        } else if (viewId === 'performance') {
            ChartsService.renderDeptPerformanceChart(StorageService.getStudents());
            StudentsModule.populateComparisonSelects();
        } else if (viewId === 'reports') {
            ReportsModule.generateReport(ReportsModule.currentReportType);
        }

        // Scroll to top of content
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    /**
     * Desktop Collapsible Sidebar & Mobile Drawer Toggle
     */
    initSidebarToggle() {
        const toggleBtn = document.getElementById('sidebar-toggle-btn');
        const sidebar = document.getElementById('app-sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        const appLayout = document.querySelector('.app-layout');
        const STORAGE_KEY = 'academic_risk_radar_sidebar_collapsed';

        if (!toggleBtn || !sidebar || !overlay || !appLayout) return;

        // Restore saved desktop sidebar preference
        if (window.innerWidth > 992 && localStorage.getItem(STORAGE_KEY) === 'true') {
            appLayout.classList.add('sidebar-collapsed');
        }

        toggleBtn.addEventListener('click', () => {
            if (window.innerWidth <= 992) {
                sidebar.classList.toggle('mobile-open');
                overlay.classList.toggle('active');
            } else {
                const isCollapsed = appLayout.classList.toggle('sidebar-collapsed');
                localStorage.setItem(STORAGE_KEY, String(isCollapsed));
                // Trigger resize after CSS transition so Chart.js canvases adapt smoothly
                setTimeout(() => window.dispatchEvent(new Event('resize')), 260);
            }
        });

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('mobile-open');
            overlay.classList.remove('active');
        });
    },

    /**
     * Topbar Notifications Tray
     */
    initNotifications() {
        const notifBtn = document.getElementById('notifications-btn');
        const notifTray = document.getElementById('notifications-tray');
        const clearBtn = document.getElementById('clear-notifications-btn');

        if (notifBtn && notifTray) {
            notifBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                notifTray.classList.toggle('active');
                this.renderNotificationsList();
            });

            // Close when clicking outside
            document.addEventListener('click', (e) => {
                if (!notifTray.contains(e.target) && !notifBtn.contains(e.target)) {
                    notifTray.classList.remove('active');
                }
            });
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                StorageService.clearActivities();
                this.renderNotificationsList();
                this.updateNotificationBadge();
                this.showToast('Notification logs cleared.', 'info');
            });
        }
    },

    /**
     * Render items inside notification tray
     */
    renderNotificationsList() {
        const list = document.getElementById('notifications-list');
        if (!list) return;

        const activities = StorageService.getActivities();
        if (activities.length === 0) {
            list.innerHTML = `<li class="notif-empty">No unread notifications</li>`;
            return;
        }

        list.innerHTML = activities.slice(0, 8).map(act => {
            const timeAgo = this.formatTimeAgo(act.timestamp);
            let icon = 'fa-bell';
            if (act.type === 'danger') icon = 'fa-circle-exclamation text-danger';
            else if (act.type === 'warning') icon = 'fa-triangle-exclamation text-warning';
            else if (act.type === 'success') icon = 'fa-circle-check text-success';
            else icon = 'fa-circle-info text-info';

            return `
                <li class="notif-item">
                    <i class="fa-solid ${icon} notif-icon"></i>
                    <div class="notif-body">
                        <span class="notif-title">${act.action}</span>
                        <span class="notif-detail">${act.details}</span>
                        <span class="notif-time">${timeAgo}</span>
                    </div>
                </li>
            `;
        }).join('');
    },

    /**
     * Update notification count badge
     */
    updateNotificationBadge() {
        const badge = document.getElementById('notifications-badge-count');
        const activities = StorageService.getActivities();
        const urgentCount = activities.filter(a => a.type === 'danger' || a.type === 'warning').length;

        if (badge) {
            if (urgentCount > 0) {
                badge.textContent = urgentCount;
                badge.style.display = 'inline-flex';
            } else {
                badge.style.display = 'none';
            }
        }
    },

    /**
     * Global Header Search
     */
    initGlobalSearch() {
        const searchInput = document.getElementById('global-search-input');
        if (!searchInput) return;

        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const val = searchInput.value.trim();
                if (val) {
                    this.switchView('students');
                    const studentSearch = document.getElementById('student-search-input');
                    if (studentSearch) {
                        studentSearch.value = val;
                        StudentsModule.searchQuery = val.toLowerCase();
                        StudentsModule.renderTable();
                    }
                    searchInput.value = '';
                }
            }
        });
    },

    /**
     * Reset Demo Data Button
     */
    initResetDataButton() {
        const resetBtn = document.getElementById('btn-reset-demo');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.showConfirmModal({
                    title: 'Reset Demo Data?',
                    message: 'Are you sure you want to restore the original 14 sample student records? All added, edited, or deleted records will be reset to factory defaults.',
                    confirmText: 'Reset Records',
                    confirmButtonClass: 'btn-danger',
                    onConfirm: () => {
                        StorageService.resetDemoData();
                        this.refreshAllViews();
                        this.showToast('Demo data and sample records restored successfully!', 'success');
                    }
                });
            });
        }
    },

    /**
     * Risk Analysis page filter pills
     */
    initRiskAnalysisFilterPills() {
        document.querySelectorAll('.risk-filter-pill').forEach(pill => {
            pill.addEventListener('click', (e) => {
                document.querySelectorAll('.risk-filter-pill').forEach(p => p.classList.remove('active'));
                e.currentTarget.classList.add('active');
                StudentsModule.renderRiskAnalysisModule();
            });
        });
    },

    /**
     * Attendance page filters
     */
    initAttendanceFilters() {
        const statusFilter = document.getElementById('attendance-status-filter');
        const searchInput = document.getElementById('attendance-search-input');

        if (statusFilter) {
            statusFilter.addEventListener('change', () => StudentsModule.renderAttendanceModule());
        }
        if (searchInput) {
            searchInput.addEventListener('input', () => StudentsModule.renderAttendanceModule());
        }
    },

    /**
     * Refresh all view components across the entire application
     */
    refreshAllViews() {
        const students = StorageService.getStudents();
        const stats = RiskEngine.calculateAggregateStats(students);

        // Update Dashboard Summary Cards
        this.updateSummaryCards(stats);

        // Update Recent Activity Feed on Dashboard
        this.renderRecentActivitiesDashboard();

        // Update High Risk Warning Banner
        this.updateHighRiskAlertBanner(stats);

        // Update Student Management Table & Comparison Selects
        StudentsModule.renderTable();
        StudentsModule.populateComparisonSelects();

        // Update Risk Analysis Module Grid
        StudentsModule.renderRiskAnalysisModule();

        // Update Attendance Monitoring Table
        StudentsModule.renderAttendanceModule();

        // Update Analytics KPI Badges
        this.updateAnalyticsKPIs(stats);

        // Refresh Chart.js visualizations
        ChartsService.updateAll();

        // Refresh Reports Document
        ReportsModule.generateReport(ReportsModule.currentReportType);

        // Update Notification Tray & Badge
        this.updateNotificationBadge();
        this.renderNotificationsList();
    },

    /**
     * Update Dashboard 4 Summary Cards & Metric Row
     */
    updateSummaryCards(stats) {
        const totalElem = document.getElementById('stat-total-students');
        const lowElem = document.getElementById('stat-low-risk');
        const medElem = document.getElementById('stat-med-risk');
        const highElem = document.getElementById('stat-high-risk');

        const avgAttElem = document.getElementById('stat-avg-attendance');
        const avgIntElem = document.getElementById('stat-avg-internals');
        const avgScoreElem = document.getElementById('stat-avg-score');

        if (totalElem) totalElem.textContent = stats.totalStudents;
        if (lowElem) lowElem.textContent = stats.lowRiskCount;
        if (medElem) medElem.textContent = stats.mediumRiskCount;
        if (highElem) highElem.textContent = stats.highRiskCount;

        // Subtitle percentages
        const lowSub = document.getElementById('stat-low-percent');
        const medSub = document.getElementById('stat-med-percent');
        const highSub = document.getElementById('stat-high-percent');

        if (lowSub) lowSub.textContent = `${stats.lowRiskPercent}% of cohort`;
        if (medSub) medSub.textContent = `${stats.mediumRiskPercent}% of cohort`;
        if (highSub) highSub.textContent = `${stats.highRiskPercent}% of cohort`;

        if (avgAttElem) avgAttElem.textContent = `${stats.avgAttendance}%`;
        if (avgIntElem) avgIntElem.textContent = `${stats.avgInternalMarks} / 30`;
        if (avgScoreElem) avgScoreElem.textContent = `${stats.avgPerformanceScore}%`;
    },

    /**
     * Update Performance Analytics Tab Metric Badges
     */
    updateAnalyticsKPIs(stats) {
        const kpiInternals = document.getElementById('analytics-avg-internals');
        const kpiQuiz = document.getElementById('analytics-avg-quiz');
        const kpiAtt = document.getElementById('analytics-avg-attendance');
        const kpiAssignments = document.getElementById('analytics-avg-assignments');

        if (kpiInternals) kpiInternals.textContent = `${stats.avgInternalMarks} / 30`;
        if (kpiQuiz) kpiQuiz.textContent = `${stats.avgQuizMarks} / 10`;
        if (kpiAtt) kpiAtt.textContent = `${stats.avgAttendance}%`;
        if (kpiAssignments) kpiAssignments.textContent = `${stats.avgAssignment}%`;
    },

    /**
     * Render Recent Activities Feed in Dashboard
     */
    renderRecentActivitiesDashboard() {
        const container = document.getElementById('dashboard-recent-activities');
        if (!container) return;

        const activities = StorageService.getActivities();
        if (activities.length === 0) {
            container.innerHTML = `<p class="text-muted small text-center py-3">No activity logs recorded yet.</p>`;
            return;
        }

        container.innerHTML = activities.slice(0, 5).map(act => {
            const timeAgo = this.formatTimeAgo(act.timestamp);
            let icon = 'fa-bell';
            let colorClass = 'activity-info';
            if (act.type === 'danger') {
                icon = 'fa-triangle-exclamation';
                colorClass = 'activity-danger';
            } else if (act.type === 'warning') {
                icon = 'fa-clock-rotate-left';
                colorClass = 'activity-warning';
            } else if (act.type === 'success') {
                icon = 'fa-circle-check';
                colorClass = 'activity-success';
            }

            return `
                <div class="activity-feed-item ${colorClass}">
                    <div class="activity-icon-bubble">
                        <i class="fa-solid ${icon}"></i>
                    </div>
                    <div class="activity-content">
                        <span class="activity-title">${act.action}</span>
                        <p class="activity-desc">${act.details}</p>
                        <span class="activity-time">${timeAgo}</span>
                    </div>
                </div>
            `;
        }).join('');
    },

    /**
     * Update alert banner if critical high risk students exist
     */
    updateHighRiskAlertBanner(stats) {
        const banner = document.getElementById('dashboard-high-risk-alert');
        if (!banner) return;

        if (stats.highRiskCount > 0) {
            banner.style.display = 'flex';
            const countSpan = document.getElementById('high-risk-alert-count');
            if (countSpan) countSpan.textContent = stats.highRiskCount;
        } else {
            banner.style.display = 'none';
        }
    },

    /**
     * Simulator: Send official notice to attendance defaulter
     */
    showNoticeSentNotification(studentName, regNo) {
        StorageService.addActivity(
            "Attendance Warning Dispatched",
            `Statutory debarment warning issued to ${studentName} (${regNo}) and faculty advisor.`,
            "warning"
        );
        this.showToast(`Official attendance notice sent to ${studentName}!`, 'warning');
        this.renderRecentActivitiesDashboard();
        this.updateNotificationBadge();
    },

    /**
     * Custom Toast Notification
     */
    showToast(message, type = 'info', iconClass = null) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        let icon = iconClass;
        if (!icon) {
            if (type === 'success') icon = 'fa-circle-check';
            else if (type === 'warning') icon = 'fa-triangle-exclamation';
            else if (type === 'danger') icon = 'fa-circle-xmark';
            else icon = 'fa-circle-info';
        }

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <i class="fa-solid ${icon} toast-icon"></i>
            <span class="toast-message">${message}</span>
            <button class="toast-close">&times;</button>
        `;

        container.appendChild(toast);

        // Auto remove after 4.2 seconds
        const timer = setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 300);
        }, 4200);

        toast.querySelector('.toast-close').addEventListener('click', () => {
            clearTimeout(timer);
            toast.remove();
        });
    },

    /**
     * Custom Reusable Confirmation Modal
     */
    showConfirmModal({ title, message, confirmText = 'Confirm', confirmButtonClass = 'btn-primary', onConfirm }) {
        const modal = document.getElementById('confirm-modal');
        const titleEl = document.getElementById('confirm-modal-title');
        const bodyEl = document.getElementById('confirm-modal-message');
        const confirmBtn = document.getElementById('confirm-modal-confirm-btn');
        const cancelBtn = document.getElementById('confirm-modal-cancel-btn');

        if (!modal) return;

        titleEl.textContent = title;
        bodyEl.innerHTML = message;
        confirmBtn.textContent = confirmText;
        confirmBtn.className = `btn ${confirmButtonClass}`;

        const handleConfirm = () => {
            modal.classList.remove('active');
            confirmBtn.removeEventListener('click', handleConfirm);
            if (typeof onConfirm === 'function') onConfirm();
        };

        const handleCancel = () => {
            modal.classList.remove('active');
            confirmBtn.removeEventListener('click', handleConfirm);
        };

        confirmBtn.onclick = handleConfirm;
        cancelBtn.onclick = handleCancel;

        modal.classList.add('active');
    },

    /**
     * Relative time formatter
     */
    formatTimeAgo(isoString) {
        if (!isoString) return 'Just now';
        const date = new Date(isoString);
        const diffMs = Date.now() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        return `${diffDays}d ago`;
    }
};

// Bootstrap application once DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

window.App = App;
