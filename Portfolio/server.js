require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 5000;

// PostgreSQL Connection Pool
const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'portfolio_db',
    password: process.env.DB_PASSWORD || 'password',
    port: process.env.DB_PORT || 5432,
});

app.use(cors());
app.use(express.json());

// Fetch all projects
app.get('/api/projects', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM projects ORDER BY created_at DESC');
        res.status(200).json(result.rows);
    } catch (err) {
        console.error('Error fetching projects:', err.message);
        res.status(500).json({ error: 'Server error retrieving projects' });
    }
});

// Handle contact form submissions
app.post('/api/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;
    
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    try {
        const query = `
            INSERT INTO contact_messages (name, email, subject, message)
            VALUES ($1, $2, $3, $4) RETURNING *;
        `;
        const values = [name, email, subject || 'No Subject', message];
        const result = await pool.query(query, values);
        
        res.status(201).json({ 
            success: true, 
            message: 'Message stored successfully!', 
            data: result.rows[0] 
        });
    } catch (err) {
        console.error('Error saving contact message:', err.message);
        res.status(500).json({ error: 'Failed to submit message' });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});