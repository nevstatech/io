// Admin Dashboard JavaScript

// Check authentication
if (sessionStorage.getItem('adminLoggedIn') !== 'true') {
    window.location.href = 'admin.html';
}

// Navigation
document.addEventListener('DOMContentLoaded', () => {
    // Section switching
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.admin-section');
    const pageTitle = document.getElementById('pageTitle');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = item.dataset.section;

            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update active section
            sections.forEach(section => section.classList.remove('active'));
            const target = document.getElementById(targetSection);
            if (target) {
                target.classList.add('active');
                
                // Update page title
                const titleMap = {
                    'dashboard': 'Dashboard',
                    'crm': 'CRM',
                    'content': 'Content Management',
                    'marketing': 'Marketing',
                    'software': 'Software',
                    'analytics': 'Analytics',
                    'settings': 'Settings'
                };
                pageTitle.textContent = titleMap[targetSection] || 'Dashboard';
            }
        });
    });

    // Mobile sidebar toggle
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.admin-sidebar');

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });

    // Logout
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('adminLoggedIn');
            sessionStorage.removeItem('adminUser');
            localStorage.removeItem('adminRemember');
            localStorage.removeItem('adminUsername');
            window.location.href = 'admin.html';
        });
    }

    // Initialize charts
    initializeCharts();

    // Content tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(t => t.classList.remove('active'));
            btn.classList.add('active');
            // Filter content based on tab
            const tab = btn.dataset.tab;
            // Add content filtering logic here
        });
    });

    // Add client button
    const addClientBtn = document.getElementById('addClientBtn');
    if (addClientBtn) {
        addClientBtn.addEventListener('click', () => {
            alert('Add Client functionality - This would open a modal in a full implementation');
        });
    }

    // Add content button
    const addContentBtn = document.getElementById('addContentBtn');
    if (addContentBtn) {
        addContentBtn.addEventListener('click', () => {
            alert('Add Content functionality - This would open an editor in a full implementation');
        });
    }

    // Client search
    const clientSearch = document.getElementById('clientSearch');
    if (clientSearch) {
        clientSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('#clientsTable tr');
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });
    }

    // Table row actions
    document.querySelectorAll('.btn-icon').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.title;
            if (action === 'Delete') {
                if (confirm('Are you sure you want to delete this item?')) {
                    this.closest('tr').remove();
                }
            } else if (action === 'Edit') {
                alert('Edit functionality - This would open an edit form in a full implementation');
            }
        });
    });
});

// Initialize Charts
function initializeCharts() {
    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx && typeof Chart !== 'undefined') {
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue',
                    data: [12000, 19000, 15000, 25000, 22000, 30000],
                    borderColor: '#6d40bd',
                    backgroundColor: 'rgba(109, 64, 189, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.6)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.6)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }

    // Campaign Chart
    const campaignCtx = document.getElementById('campaignChart');
    if (campaignCtx && typeof Chart !== 'undefined') {
        new Chart(campaignCtx, {
            type: 'doughnut',
            data: {
                labels: ['Social Media', 'Email', 'PPC', 'SEO'],
                datasets: [{
                    data: [30, 25, 25, 20],
                    backgroundColor: [
                        '#6d40bd',
                        '#8b5dd4',
                        '#a855f7',
                        '#c084fc'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'rgba(255, 255, 255, 0.8)'
                        }
                    }
                }
            }
        });
    }

    // Traffic Chart
    const trafficCtx = document.getElementById('trafficChart');
    if (trafficCtx && typeof Chart !== 'undefined') {
        new Chart(trafficCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Visitors',
                    data: [1200, 1900, 1500, 2500, 2200, 1800, 1400],
                    backgroundColor: 'rgba(109, 64, 189, 0.8)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.6)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.6)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }

    // Conversion Chart
    const conversionCtx = document.getElementById('conversionChart');
    if (conversionCtx && typeof Chart !== 'undefined') {
        new Chart(conversionCtx, {
            type: 'line',
            data: {
                labels: ['Visit', 'Interest', 'Consideration', 'Purchase'],
                datasets: [{
                    label: 'Conversion Rate',
                    data: [100, 60, 30, 10],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.6)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.6)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }
}

// API simulation for content management
class ContentAPI {
    static async getContent(type) {
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    marketing: [
                        { id: 1, title: 'Marketing Services Page', type: 'marketing', updated: '2024-01-15' },
                        { id: 2, title: 'Social Media Campaign', type: 'marketing', updated: '2024-01-14' }
                    ],
                    software: [
                        { id: 3, title: 'Software Services Page', type: 'software', updated: '2024-01-15' },
                        { id: 4, title: 'Web Development Guide', type: 'software', updated: '2024-01-13' }
                    ]
                }[type] || []);
            }, 300);
        });
    }

    static async saveContent(content) {
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ success: true, id: Date.now() });
            }, 300);
        });
    }
}

