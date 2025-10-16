document.addEventListener('DOMContentLoaded', function () {
    const profileForm = document.getElementById('profileForm');
    const usernameInput = document.getElementById('username');
    const displayUsername = document.getElementById('displayUsername');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm_password');
    const bioInput = document.getElementById('bio');
    const logoutBtn = document.getElementById('logoutBtn');

    // Load saved data from localStorage
    const savedData = JSON.parse(localStorage.getItem('profileData')) || {};
    if (savedData.username) {
        usernameInput.value = savedData.username;
        displayUsername.textContent = savedData.username;
    }
    if (savedData.email) {
        document.getElementById('email').value = savedData.email;
    }
    if (savedData.bio) {
        bioInput.value = savedData.bio;
    }

    // Form submission
    profileForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const bio = bioInput.value;

        // Validate passwords
        if (password && password !== confirmPassword) {
            confirmPasswordInput.classList.add('is-invalid');

            let errorMsg = confirmPasswordInput.parentElement.querySelector('.invalid-feedback');
            if (!errorMsg) {
                errorMsg = document.createElement('div');
                errorMsg.className = 'invalid-feedback d-block';
                errorMsg.textContent = 'Passwords do not match!';
                confirmPasswordInput.parentElement.appendChild(errorMsg);
            }
            return false;
        }

        // Validate bio length
        if (bio.length > 500) {
            bioInput.classList.add('is-invalid');

            let errorMsg = bioInput.parentElement.querySelector('.invalid-feedback');
            if (!errorMsg) {
                errorMsg = document.createElement('div');
                errorMsg.className = 'invalid-feedback d-block';
                errorMsg.textContent = 'Bio must be less than 500 characters!';
                bioInput.parentElement.appendChild(errorMsg);
            }
            return false;
        }

        // Save to localStorage
        const profileData = {
            username: usernameInput.value,
            email: document.getElementById('email').value,
            bio: bioInput.value
        };
        localStorage.setItem('profileData', JSON.stringify(profileData));

        // Update display username
        displayUsername.textContent = usernameInput.value;

        // Clear password fields
        passwordInput.value = '';
        confirmPasswordInput.value = '';

        // Show success overlay
        showSuccessOverlay();
    });

    // Remove error on password input
    confirmPasswordInput.addEventListener('input', function () {
        this.classList.remove('is-invalid');
        const error = this.parentElement.querySelector('.invalid-feedback');
        if (error) error.remove();
    });

    // Bio character counter
    const bioHint = bioInput.parentElement.querySelector('.form-text');
    bioInput.addEventListener('input', function () {
        const remaining = 500 - this.value.length;
        bioHint.textContent = `${remaining} characters remaining`;
        bioHint.classList.remove('text-muted', 'text-warning', 'text-danger');

        if (remaining < 0) {
            bioHint.classList.add('text-danger');
        } else if (remaining < 50) {
            bioHint.classList.add('text-warning');
        } else {
            bioHint.classList.add('text-muted');
        }

        this.classList.remove('is-invalid');
        const error = this.parentElement.querySelector('.invalid-feedback');
        if (error) error.remove();
    });

    // Logout button
    logoutBtn.addEventListener('click', function () {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('profileData');
            alert('Logged out successfully!');
            // Reset to default values
            usernameInput.value = 'JohnDoe';
            displayUsername.textContent = 'JohnDoe';
            document.getElementById('email').value = 'john.doe@example.com';
            bioInput.value = 'Web developer passionate about creating beautiful and functional user experiences. Love coding, design, and coffee!';
        }
    });

    // Ripple effect
    const buttons = document.querySelectorAll('.btn-save, .btn-logout');
    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Show success overlay function
    function showSuccessOverlay() {
        const overlay = document.getElementById('profileSuccessOverlay');
        overlay.classList.remove('d-none');
        overlay.classList.add('fade-in');

        setTimeout(() => {
            overlay.classList.remove('fade-in');
            overlay.classList.add('fade-out');

            overlay.addEventListener('animationend', () => {
                overlay.classList.add('d-none');
                overlay.classList.remove('fade-out');
            }, { once: true });
        }, 3000);
    }
});