// Admin Login JavaScript

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('loginError');

    // Default admin credentials (in production, this would be handled by a backend)
    const ADMIN_CREDENTIALS = {
        username: 'inshaal_502231',
        password: 'nevstax_hubx502'
    };

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;

        // Simple validation
        if (!username || !password) {
            showError('Please enter both username and password');
            return;
        }

        // Check credentials
        if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
            // Store session
            if (remember) {
                localStorage.setItem('adminRemember', 'true');
                localStorage.setItem('adminUsername', username);
            } else {
                sessionStorage.setItem('adminLoggedIn', 'true');
            }
            sessionStorage.setItem('adminLoggedIn', 'true');
            sessionStorage.setItem('adminUser', username);

            // Redirect to dashboard
            window.location.href = 'admin-dashboard.html';
        } else {
            showError('Invalid username or password');
        }
    });

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.add('show');
        
        setTimeout(() => {
            errorMessage.classList.remove('show');
        }, 5000);
    }

    // Check if already logged in
    if (sessionStorage.getItem('adminLoggedIn') === 'true') {
        window.location.href = 'admin-dashboard.html';
    }

    // Pre-fill username if remembered
    if (localStorage.getItem('adminRemember') === 'true') {
        const rememberedUsername = localStorage.getItem('adminUsername');
        if (rememberedUsername) {
            document.getElementById('username').value = rememberedUsername;
            document.getElementById('remember').checked = true;
        }
    }
});

