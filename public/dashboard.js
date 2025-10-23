const API_URL = 'http://localhost:3000';
let currentUser = null;
let allSkills = [];

// Load user data on page load
window.onload = function() {
    const userData = localStorage.getItem('currentUser');
    if (!userData) {
        window.location.href = 'index.html';
        return;
    }
    
    currentUser = JSON.parse(userData);
    loadUserInfo();
    loadAllSkills();
    loadMatches();
};

// Load user information
function loadUserInfo() {
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userCity').textContent = currentUser.city;
    document.getElementById('userRating').textContent = currentUser.avg_rating || '0.00';
}

// Load all available skills
async function loadAllSkills() {
    try {
        const response = await fetch(`${API_URL}/skills`);
        allSkills = await response.json();
        displayAllSkills(allSkills);
        populateSkillSelect();
    } catch (error) {
        console.error('Error loading skills:', error);
    }
}

// Display all skills in browse section
function displayAllSkills(skills) {
    const container = document.getElementById('allSkills');
    container.innerHTML = skills.map(skill => `
        <div class="skill-card">
            <div class="skill-icon">🎯</div>
            <h3>${skill.skill_name}</h3>
            <button class="btn btn-primary" onclick="findMatchesForSkill(${skill.skill_id})">
                Find Matches
            </button>
        </div>
    `).join('');
}

// Populate skill select dropdown
function populateSkillSelect() {
    const select = document.getElementById('skillSelect');
    select.innerHTML = '<option value="">Choose a skill...</option>' +
        allSkills.map(skill => `
            <option value="${skill.skill_id}">${skill.skill_name}</option>
        `).join('');
}

// Search skills
function searchSkills() {
    const searchTerm = document.getElementById('skillSearch').value.toLowerCase();
    const filtered = allSkills.filter(skill => 
        skill.skill_name.toLowerCase().includes(searchTerm)
    );
    displayAllSkills(filtered);
}

// Show different sections
function showSection(section) {
    // Remove active class from all sections and nav links
    document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));
    
    // Add active class to selected section
    const sectionMap = {
        'browse': 'browseSection',
        'mySkills': 'mySkillsSection',
        'matches': 'matchesSection',
        'feedback': 'feedbackSection'
    };
    
    document.getElementById(sectionMap[section]).classList.add('active');
    event.target.classList.add('active');
    
    // Load section-specific data
    if (section === 'matches') {
        loadMatches();
    } else if (section === 'feedback') {
        loadFeedback();
    }
}

// Show add skill modal
function showAddSkillModal(type) {
    document.getElementById('skillType').value = type;
    document.getElementById('addSkillTitle').textContent = 
        type === 'offer' ? 'Add Skill to Offer' : 'Add Skill to Learn';
    document.getElementById('addSkillModal').style.display = 'block';
}

// Handle add skill form submission
async function handleAddSkill(event) {
    event.preventDefault();
    
    const skillData = {
        user_id: currentUser.user_id,
        skill_id: document.getElementById('skillSelect').value,
        skill_type: document.getElementById('skillType').value,
        proficiency_level: document.getElementById('proficiency').value
    };
    
    try {
        // Note: You'll need to add a UserSkills endpoint in your backend
        alert('Skill added successfully! (Note: Backend endpoint needed)');
        closeModal('addSkillModal');
        document.getElementById('addSkillForm').reset();
    } catch (error) {
        console.error('Error adding skill:', error);
        alert('Failed to add skill. Please try again.');
    }
}

// Load matches
async function loadMatches() {
    try {
        const response = await fetch(`${API_URL}/matches`);
        const matches = await response.json();
        
        // Filter matches for current user
        const userMatches = matches.filter(m => 
            m.user1_id === currentUser.user_id || m.user2_id === currentUser.user_id
        );
        
        const container = document.getElementById('matchesList');
        
        if (userMatches.length === 0) {
            container.innerHTML = '<p>No matches yet. Start browsing skills to find matches!</p>';
            return;
        }
        
        container.innerHTML = userMatches.map(match => `
            <div class="match-card ${match.status}">
                <div class="match-header">
                    <h3>Match #${match.match_id}</h3>
                    <span class="match-status ${match.status}">${match.status}</span>
                </div>
                <p><strong>Created:</strong> ${new Date(match.created_at).toLocaleDateString()}</p>
                ${match.status === 'pending' ? `
                    <div class="match-actions">
                        <button class="btn-accept" onclick="updateMatchStatus(${match.match_id}, 'accepted')">Accept</button>
                        <button class="btn-reject" onclick="updateMatchStatus(${match.match_id}, 'rejected')">Reject</button>
                    </div>
                ` : ''}
                ${match.status === 'accepted' ? `
                    <button class="btn btn-primary" onclick="leaveFeedback(${match.match_id})">Leave Feedback</button>
                ` : ''}
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading matches:', error);
    }
}

// Update match status
async function updateMatchStatus(matchId, status) {
    try {
        const response = await fetch(`${API_URL}/matches/${matchId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status })
        });
        
        if (response.ok) {
            alert(`Match ${status}!`);
            loadMatches(); // Reload matches
        }
    } catch (error) {
        console.error('Error updating match:', error);
    }
}

// Leave feedback
function leaveFeedback(matchId) {
    const rating = prompt('Rate your experience (1-5):');
    const comment = prompt('Leave a comment:');
    
    if (rating && comment) {
        submitFeedback(matchId, parseInt(rating), comment);
    }
}

// Submit feedback
async function submitFeedback(matchId, rating, comment) {
    try {
        const response = await fetch(`${API_URL}/feedback/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ match_id: matchId, rating, comment })
        });
        
        if (response.ok) {
            alert('Feedback submitted!');
            loadMatches();
        }
    } catch (error) {
        console.error('Error submitting feedback:', error);
    }
}

// Load feedback
async function loadFeedback() {
    try {
        const response = await fetch(`${API_URL}/feedback`);
        const feedback = await response.json();
        
        const container = document.getElementById('feedbackList');
        
        if (feedback.length === 0) {
            container.innerHTML = '<p>No feedback yet.</p>';
            return;
        }
        
        container.innerHTML = feedback.map(f => `
            <div class="feedback-card">
                <div class="feedback-header">
                    <h3>Match #${f.match_id}</h3>
                    <span class="feedback-rating">${'⭐'.repeat(f.rating)}</span>
                </div>
                <p>${f.comment}</p>
                <small>${new Date(f.created_at).toLocaleDateString()}</small>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading feedback:', error);
    }
}

// Find matches for a specific skill
function findMatchesForSkill(skillId) {
    alert(`Finding matches for skill ID: ${skillId}\n(This feature needs to be implemented in the backend)`);
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Close modal
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}
