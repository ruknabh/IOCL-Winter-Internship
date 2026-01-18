import getPool from '../config/db.js';

/* -------- LOGIN HELPER -------- */
export const findUserByIdAndName = async (userId, fullName) => {
  const pool = getPool();

  const [rows] = await pool.query(
    `SELECT user_id, full_name, role
     FROM user_master
     WHERE user_id = ? AND full_name = ?`,
    [userId, fullName]
  );

  return rows.length ? rows[0] : null;
};

/* -------- CREATE USER -------- */
export const createUser = async (userData) => {
  const pool = getPool();

  const {
    user_id,
    full_name,
    department,
    designation,
    contact_no,
    email,
    role
  } = userData;

  await pool.query(
    `INSERT INTO user_master
     (user_id, full_name, department, designation, contact_no, email, status, role)
     VALUES (?, ?, ?, ?, ?, ?, 'ACTIVE', ?)`,
    [user_id, full_name, department, designation, contact_no, email, role]
  );
};

/* -------- GET USERS FOR ASSIGNMENT -------- */
export const getUsersService = async (search) => {
  const pool = getPool();

  let query = `
    SELECT
      user_id,
      full_name,
      department,
      designation
    FROM user_master
    WHERE status = 'ACTIVE'
  `;

  const params = [];

  if (search) {
    query += `
      AND (
        user_id LIKE ?
        OR full_name LIKE ?
      )
    `;
    params.push(`%${search}%`, `%${search}%`);
  }

  query += ` ORDER BY full_name ASC`;

  const [rows] = await pool.query(query, params);

  return rows;
};
