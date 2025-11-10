// services/db.service.js
const pool = require('./db'); // Adjust path to your db connection file

async function excuteQuery(query, param = []) {
  const client = await pool.connect();
  try {
    const result = await client.query(query, param);
    return result.rows;
  } finally {
    client.release();
  }
}
async function findUserByEmail(email){
    const query = 'SELECT * FROM tbl_user WHERE email = $1';
    return excuteQuery(query, [email]);
}
// Export the functions
module.exports = {
  excuteQuery,
  findUserByEmail
};