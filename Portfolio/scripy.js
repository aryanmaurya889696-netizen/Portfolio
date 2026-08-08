const API_BASE = 'http://localhost:5000/api';

// Fallback project data if backend is offline
const fallbackProjects = [
    {
        title: 'Full-Stack Portfolio Engine',
        description: 'A responsive full-stack platform built with Node.js, Express, and PostgreSQL.',
        tags: ['Node.js', 'PostgreSQL', 'Express', 'JavaScript'],
        github_link: 'https://github.com/aryanmaurya889696-netizen'
    },
    {
        title: 'DSA Algorithm Visualizer',
        description: 'Implementation and analysis of core Data Structures and search/sort algorithms.',
        tags: ['Python', 'Java', 'DSA'],
        github_link: 'https://github.com/aryanmaurya889696-netizen'
    }
];

// Fetch and render projects from PostgreSQL via Express
async function loadProjects() {
    const grid = document.getElementById('projectsGrid');
    try {
        const res = await fetch(`${API_BASE}/projects`);
        if (!res.ok) throw new Error('API unreachable');
        const projects = await res.json();
        renderProjects(projects.length > 0 ? projects : fallbackProjects);
    } catch (err) {
        console.warn('Backend unavailable, using fallback data:', err);
        renderProjects(fallbackProjects);
    }
}

function renderProjects(projects) {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = projects.map(proj => `
        <div class="project-card">
            <div>
                <h3>${proj.title}</h3>
                <p>${proj.description}</p>
                <div class="project-tags">
                    ${(proj.tags || []).map(t => `<span>${t}</span>`).join('')}
                </div>
            </div>
            <div class="project-links">
                <a href="${proj.github_link || '#'}" target="_blank"><i class="fab fa-github"></i> GitHub Code</a>
            </div>
        </div>
    `).join('');
}

// Handle dynamic Contact Form submission to PostgreSQL
document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const feedback = document.getElementById('formFeedback');
    feedback.textContent = 'Sending...';
    feedback.style.color = '#38bdf8';

    const payload = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
    };

    try {
        const res = await fetch(`${API_BASE}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (res.ok) {
            feedback.textContent = 'Message sent and stored in database!';
            feedback.style.color = '#4ade80';
            document.getElementById('contactForm').reset();
        } else {
            feedback.textContent = data.error || 'Submission failed.';
            feedback.style.color = '#f87171';
        }
    } catch (err) {
        feedback.textContent = 'Backend server offline. Message could not be saved.';
        feedback.style.color = '#f87171';
    }
});

document.addEventListener('DOMContentLoaded', loadProjects);