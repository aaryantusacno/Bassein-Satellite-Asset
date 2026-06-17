import { pool } from './db';

async function initDB() {
  try {
    console.log('Creating tables...');

    await pool.query(`
      CREATE TABLE IF NOT EXISTS employees (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        designation VARCHAR(255) NOT NULL,
        department VARCHAR(255),
        photograph_url TEXT,
        date_of_birth DATE,
        superannuation_date DATE,
        role_type VARCHAR(50) NOT NULL, -- 'ED', 'SENIOR_OFFICER', 'STAFF'
        display_order INTEGER DEFAULT 0
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS top_stories (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        image_url TEXT NOT NULL,
        redirect_link TEXT,
        start_date DATE,
        end_date DATE,
        display_order INTEGER DEFAULT 0
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS production_data (
        id SERIAL PRIMARY KEY,
        record_date DATE NOT NULL,
        field_name VARCHAR(100) NOT NULL, -- 'BPA', 'BPB', 'B-193', 'D-1'
        oil_bopd NUMERIC,
        gas_mmscfd NUMERIC,
        condensate_bopd NUMERIC,
        water_bwpd NUMERIC
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS documents (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        document_type VARCHAR(50) NOT NULL, -- 'INTERNAL_ORDER', 'TECHNICAL_SESSION', 'MANUAL'
        file_url TEXT NOT NULL,
        upload_date DATE DEFAULT CURRENT_DATE
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS calendar_events (
        id SERIAL PRIMARY KEY,
        event_date DATE NOT NULL,
        event_description TEXT NOT NULL
      );
    `);

    console.log('Tables created successfully.');

    // Seed Data
    console.log('Seeding initial data...');

    // Seed ED
    await pool.query(`
      INSERT INTO employees (name, designation, role_type, photograph_url)
      SELECT 'Sh. Neeraj Lal', 'ED-Asset Manager', 'ED', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format'
      WHERE NOT EXISTS (SELECT 1 FROM employees WHERE role_type = 'ED');
    `);

    // Seed Senior Officers
    await pool.query(`
      INSERT INTO employees (name, designation, role_type, photograph_url, display_order)
      SELECT 'Sh. Rajesh Kumar', 'GM (Production)', 'SENIOR_OFFICER', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&auto=format', 1
      WHERE NOT EXISTS (SELECT 1 FROM employees WHERE name = 'Sh. Rajesh Kumar');
    `);
    await pool.query(`
      INSERT INTO employees (name, designation, role_type, photograph_url, display_order)
      SELECT 'Smt. Priya Sharma', 'DGM (HR)', 'SENIOR_OFFICER', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&auto=format', 2
      WHERE NOT EXISTS (SELECT 1 FROM employees WHERE name = 'Smt. Priya Sharma');
    `);
    
    // Seed Birthdays
    await pool.query(`
      INSERT INTO employees (name, designation, role_type, date_of_birth)
      SELECT 'Rahul Verma', 'SE (Production)', 'STAFF', '1990-05-29'
      WHERE NOT EXISTS (SELECT 1 FROM employees WHERE name = 'Rahul Verma');
    `);
    await pool.query(`
      INSERT INTO employees (name, designation, role_type, date_of_birth)
      SELECT 'Anita Desai', 'EE (Electrical)', 'STAFF', '1985-05-29'
      WHERE NOT EXISTS (SELECT 1 FROM employees WHERE name = 'Anita Desai');
    `);
    await pool.query(`
      INSERT INTO employees (name, designation, role_type, date_of_birth)
      SELECT 'Vikram Singh', 'AEE (Mechanical)', 'STAFF', '1992-05-29'
      WHERE NOT EXISTS (SELECT 1 FROM employees WHERE name = 'Vikram Singh');
    `);

    // Seed Superannuations
    await pool.query(`
      INSERT INTO employees (name, designation, role_type, superannuation_date)
      SELECT 'R. K. Menon', 'CGM (Drilling)', 'STAFF', '2026-05-31'
      WHERE NOT EXISTS (SELECT 1 FROM employees WHERE name = 'R. K. Menon');
    `);
    await pool.query(`
      INSERT INTO employees (name, designation, role_type, superannuation_date)
      SELECT 'S. P. Gupta', 'GM (Geology)', 'STAFF', '2026-05-31'
      WHERE NOT EXISTS (SELECT 1 FROM employees WHERE name = 'S. P. Gupta');
    `);
    
    // Seed Top Stories
    await pool.query(`
      INSERT INTO top_stories (title, description, image_url, display_order)
      SELECT 'BPA Platform Upgradation Completed', 'Successfully completed the phase 2 upgradation of BPA platform enhancing daily production capacity by 15%.', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop', 1
      WHERE NOT EXISTS (SELECT 1 FROM top_stories WHERE title = 'BPA Platform Upgradation Completed');
    `);
    await pool.query(`
      INSERT INTO top_stories (title, description, image_url, display_order)
      SELECT 'Safety Excellence Award 2026', 'Bassein & Satellite Asset receives the National Safety Excellence Award for zero LTI in the last operational year.', 'https://images.unsplash.com/photo-1542382156909-9ae382da5bf1?q=80&w=1200&auto=format&fit=crop', 2
      WHERE NOT EXISTS (SELECT 1 FROM top_stories WHERE title = 'Safety Excellence Award 2026');
    `);

    // Seed Internal Orders
    await pool.query(`
      INSERT INTO documents (title, document_type, file_url, upload_date)
      SELECT 'Circular: Monsoon Preparedness 2026', 'INTERNAL_ORDER', '#', '2026-05-28'
      WHERE NOT EXISTS (SELECT 1 FROM documents WHERE title = 'Circular: Monsoon Preparedness 2026');
    `);
    await pool.query(`
      INSERT INTO documents (title, document_type, file_url, upload_date)
      SELECT 'Guidelines for Offshore Deployment', 'INTERNAL_ORDER', '#', '2026-05-25'
      WHERE NOT EXISTS (SELECT 1 FROM documents WHERE title = 'Guidelines for Offshore Deployment');
    `);

    // Seed Calendar
    await pool.query(`
      INSERT INTO calendar_events (event_date, event_description)
      SELECT '2026-05-29', 'Safety Audit Review'
      WHERE NOT EXISTS (SELECT 1 FROM calendar_events WHERE event_description = 'Safety Audit Review');
    `);
    await pool.query(`
      INSERT INTO calendar_events (event_date, event_description)
      SELECT '2026-05-15', 'Monthly Production Review'
      WHERE NOT EXISTS (SELECT 1 FROM calendar_events WHERE event_description = 'Monthly Production Review');
    `);

    console.log('Database initialized and seeded successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

initDB();
