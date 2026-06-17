const { Pool } = require('pg');

const ports = [5432, 5433, 5434];

async function tryConnect() {
  for (const port of ports) {
    console.log(`Trying port ${port}...`);
    const pool = new Pool({
      user: 'postgres',
      host: 'localhost',
      database: 'ongc1',
      password: 'admin',
      port: port,
    });
    try {
      await pool.query('SELECT NOW()');
      console.log(`Connected successfully on port ${port} with password admin`);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS ed_messages (
          id SERIAL PRIMARY KEY,
          file_path TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      console.log('Table created!');
      return process.exit(0);
    } catch (e) {
      console.error(`Failed on port ${port} with admin: ${e.message}`);
    }

    const pool2 = new Pool({
      user: 'postgres',
      host: 'localhost',
      database: 'ongc1',
      password: 'postgres',
      port: port,
    });
    try {
      await pool2.query('SELECT NOW()');
      console.log(`Connected successfully on port ${port} with password postgres`);
      await pool2.query(`
        CREATE TABLE IF NOT EXISTS ed_messages (
          id SERIAL PRIMARY KEY,
          file_path TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      console.log('Table created!');
      return process.exit(0);
    } catch (e) {
      console.error(`Failed on port ${port} with postgres: ${e.message}`);
    }
  }
}

tryConnect();
