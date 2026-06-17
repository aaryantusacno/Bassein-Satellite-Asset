import express from 'express';
import cors from 'cors';
import { pool } from './db';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API Endpoints

// 1. Employees (ED, Senior Officers)
app.get('/api/employees', async (req, res) => {
  try {
    const result = await pool.query('SELECT name, designation, photograph as photograph_url, \'SENIOR_OFFICER\' as role_type FROM senior_officials ORDER BY display_order ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Specific route for birthdays
app.get('/api/birthdays', async (req, res) => {
  try {
    res.json([]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Specific route for superannuations
app.get('/api/superannuations', async (req, res) => {
  try {
    res.json([]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/employees', async (req, res) => {
  try {
    const { name, designation, department, photograph_url, role_type, display_order } = req.body;
    const result = await pool.query(
      `INSERT INTO employees (name, designation, department, photograph_url, role_type, display_order) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [name, designation, department, photograph_url, role_type, display_order || 0]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 2. Top Stories (mapped to homepage_sliders)
app.get('/api/top-stories', async (req, res) => {
  try {
    const result = await pool.query('SELECT banner_title as title, caption as description, banner_image as image_url FROM homepage_sliders ORDER BY display_order ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/top-stories', async (req, res) => {
  try {
    const { title, description, image_url, redirect_link, display_order } = req.body;
    const result = await pool.query(
      `INSERT INTO top_stories (title, description, image_url, redirect_link, display_order) 
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [title, description, image_url, redirect_link, display_order || 0]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 3. Documents (Internal Orders, Technical Sessions)
app.get('/api/documents', async (req, res) => {
  try {
    const { document_type } = req.query;
    let query = 'SELECT * FROM documents';
    let params: any[] = [];
    
    if (document_type) {
      query += ' WHERE document_type = $1';
      params.push(document_type);
    }
    query += ' ORDER BY upload_date DESC';
    
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 4. Calendar Events
app.get('/api/calendar-events', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM calendar_events');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});


app.listen(port, () => {
  console.log(`Backend API running on http://localhost:${port}`);
});
