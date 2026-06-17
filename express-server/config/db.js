const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'postgres',
  host: process.env.DB_HOST || 'postgres1',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'ongc1',
});

module.exports = pool;
