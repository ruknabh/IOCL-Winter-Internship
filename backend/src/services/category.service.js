import getPool from '../config/db.js';


export const getCategoriesService = async () => {
    
  const pool = getPool();
  const [rows] = await pool.execute(
    'SELECT asset_category_id, category_name FROM asset_category_master'
  );
  return rows;
};
