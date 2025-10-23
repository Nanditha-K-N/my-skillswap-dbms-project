// API Base URL
const API_URL = 'http://localhost:3000';

// Modal Functions
function showLogin() {
    closeModal('registerModal');
    document.getElementById('loginModal').style.display = 'block';
}

function showRegister() {
    closeModal('loginModal');
    document.getElementById('registerModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Scroll to skills section
function scrollToSkills() {
    document.getElementById('skills').scrollIntoView({ behavior: 'smooth' });
}

// Handle Login
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        // Note: You'll need to implement authentication endpoint in your backend
        // For now, this is a placeholder
        const response = await fetch(`${API_URL}/users`);
        const users = await response.json();
        
        // Simple check (NOT SECURE - just for demonstration)
        const user = users.find(u => u.email === email);
        
        if (user) {
            // Store user session (in production, use proper JWT or session management)
            localStorage.setItem('currentUser', JSON.stringify(user));
            alert('Login successful!');
            closeModal('loginModal');
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid credentials!');
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed. Please try again.');
    }
}

// Handle Registration
async function handleRegister(event) {
    event.preventDefault();
    
    const userData = {
        name: document.getElementById('registerName').value,
        email: document.getElementById('registerEmail').value,
        password_hash: document.getElementById('registerPassword').value, // In production, hash this on backend
        city: document.getElementById('registerCity').value,
        bio: document.getElementById('registerBio').value
    };
    
    try {
        const response = await fetch(`${API_URL}/users/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            alert('Registration successful! Please login.');
            closeModal('registerModal');
            showLogin();
        } else {
            alert('Registration failed: ' + (result.error || 'Unknown error'));
        }
    } catch (error) {
        console.error('Registration error:', error);
        alert('Registration failed. Please try again.');
    }
}

// Load Skills
async function loadSkills() {
    try {
        const response = await fetch(`${API_URL}/skills`);
        const skills = await response.json();
        
        const skillsGrid = document.getElementById('skillsGrid');
        
        if (skills.length > 0) {
            skillsGrid.innerHTML = skills.map(skill => `
                <div class="skill-card">
                    <div class="skill-icon">🎯</div>
                    <h3>${skill.skill_name}</h3>
                    <p>Click to explore</p>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading skills:', error);
    }
}

// Load skills when page loads
if (document.getElementById('skillsGrid')) {
    loadSkills();
}
