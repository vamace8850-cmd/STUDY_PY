/* ============================================
   PREMIUM NEON LOGIN MODAL LOGIC
   ============================================ */

class LoginModal {
    constructor() {
        this.modalOverlay = document.getElementById('loginModalOverlay');
        this.modalCard = document.getElementById('loginModalCard');
        this.closeButton = document.getElementById('loginModalClose');
        this.tabButtons = document.querySelectorAll('.tab-btn');
        this.tabIndicator = document.querySelector('.tab-indicator');
        this.formContainers = document.querySelectorAll('.login-form-container');
        this.passwordToggles = document.querySelectorAll('.password-toggle');
        this.notificationContainer = document.getElementById('loginNotificationContainer');
    }

    init() {
        if (!this.modalOverlay) return;
        this.addEventListeners();
    }

    addEventListeners() {
        // Close
        this.closeButton.addEventListener('click', () => this.close());
        this.modalOverlay.addEventListener('click', (e) => {
            if (e.target === this.modalOverlay) this.close();
        });

        // Tabs
        this.tabButtons.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });

        // Footer links switching tabs
        document.querySelectorAll('.login-modal-footer a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchTab(link.dataset.tab);
            });
        });

        // Toggle Password
        this.passwordToggles.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const input = e.target.previousElementSibling;
                if (input.type === 'password') {
                    input.type = 'text';
                    e.target.textContent = '🙈';
                } else {
                    input.type = 'password';
                    e.target.textContent = '👁️';
                }
            });
        });

        // Forms
        document.getElementById('loginForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.showNotification('Login Successful! Welcome back.', 'success');
            setTimeout(() => this.close(), 1500);
        });

        document.getElementById('signupForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.showNotification('Account Created! Please log in.', 'success');
            this.switchTab('login');
        });
    }

    open() {
        this.modalOverlay.classList.add('visible');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    close() {
        this.modalOverlay.classList.remove('visible');
        document.body.style.overflow = '';
    }

    switchTab(tabName) {
        this.tabButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        const activeBtn = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
        if(activeBtn) {
            this.tabIndicator.style.width = `${activeBtn.offsetWidth}px`;
            this.tabIndicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
        }

        this.formContainers.forEach(container => {
            if(container.id.includes(tabName)) {
                container.classList.add('active');
                container.style.display = 'block';
            } else {
                container.classList.remove('active');
                container.style.display = 'none';
            }
        });

        // Toggle footer text
        document.getElementById('footerLoginText').style.display = tabName === 'login' ? 'block' : 'none';
        document.getElementById('footerSignupText').style.display = tabName === 'signup' ? 'block' : 'none';
    }

    showNotification(msg, type) {
        const notif = document.createElement('div');
        notif.className = `login-notification ${type}`;
        notif.innerText = msg;
        this.notificationContainer.appendChild(notif);
        setTimeout(() => notif.remove(), 3000);
    }
}

// Global Instance
window.loginModal = new LoginModal();
document.addEventListener('DOMContentLoaded', () => {
    window.loginModal.init();
});

// Helper functions for external use
function openLoginModal() {
    window.loginModal.open();
}