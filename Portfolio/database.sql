CREATE DATABASE portfolio_db;

\c portfolio_db;

-- Table for Contact Form Submissions
CREATE TABLE contact_messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for Projects
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    tags TEXT[] NOT NULL,
    github_link VARCHAR(255),
    live_link VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Initial Projects
INSERT INTO projects (title, description, tags, github_link, live_link) 
VALUES 
('Full-Stack Web App', 'A scalable full-stack application integrated with PostgreSQL and RESTful API architecture.', ARRAY['Node.js', 'Express', 'PostgreSQL', 'HTML/CSS'], 'https://github.com/aryanmaurya889696-netizen', '#'),
('Smart AI Assistant & DSA Visualizer', 'Interactive algorithms and AI tools implementation focusing on performance and optimization.', ARRAY['Python', 'DSA', 'REST APIs'], 'https://github.com/aryanmaurya889696-netizen', '#');