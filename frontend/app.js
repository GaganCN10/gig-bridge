// Utility functions
function getToken() {
    return localStorage.getItem('token');
}

function getUserType() {
    return localStorage.getItem('userType');
}

function isLoggedIn() {
    return !!getToken();
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    window.location.href = 'login.html';
}

// Show start journey only if logged in
document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('start-journey');
    if (startButton) {
        if (isLoggedIn()) {
            startButton.style.display = 'inline-block';
            startButton.addEventListener('click', () => {
                const userType = getUserType();
                if (userType === 'student') {
                    window.location.href = 'student_jobs.html';
                } else if (userType === 'employer') {
                    window.location.href = 'employer_post.html';
                }
            });
        } else {
            startButton.style.display = 'inline-block';
            startButton.addEventListener('click', () => {
                window.location.href = 'login.html';
            });
        }
    }
});