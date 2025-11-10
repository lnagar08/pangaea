const { Pool } = require('pg');
const dbConfig = require('./db.config'); // Adjust path as needed

const pool = new Pool({
  user: dbConfig.USER,
  host: dbConfig.HOST,
  database: dbConfig.DB,
  password: dbConfig.PASSWORD,
  port: 5432, // Adjust port if necessary
});

module.exports = pool;