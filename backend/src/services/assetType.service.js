import getPool from '../config/db.js';
import ApiError from '../utils/ApiError.js';

// 🔹 CREATE MAINTENANCE
export const createMaintenanceService = async (data) => {
  const pool = getPool();

  const {
    asset_tag_no,
    reported_by_user_id,
    complaint_description
  } = data;

  // 1️⃣ Insert maintenance record
  await pool.execute(
    `
    INSERT INTO maintenance_register (
      asset_tag_no,
      reported_by_user_id,
      complaint_date,
      complaint_description,
      maintenance_status
    ) VALUES (?, ?, CURDATE(), ?, 'PENDING')
    `,
    [asset_tag_no, reported_by_user_id, complaint_description]
  );

  // 2️⃣ Update asset status
  await pool.execute(
    `
    UPDATE asset_master
    SET asset_status = 'MAINTENANCE'
    WHERE asset_tag_no = ?
    `,
    [asset_tag_no]
  );
};

// 🔹 GET MAINTENANCE LIST
export const getMaintenanceListService = async () => {
  const pool = getPool();

  const [rows] = await pool.execute(
    `
    SELECT
      complaint_id,
      asset_tag_no,
      complaint_date,
      complaint_description,
      maintenance_status,
      resolved_date,
      resolution_remarks
    FROM maintenance_register
    ORDER BY complaint_date DESC
    `
  );

  return rows;
};

// 🔹 RESOLVE MAINTENANCE
export const resolveMaintenanceService = async (complaintId, remarks) => {
  const pool = getPool();
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    // 1️⃣ Fetch maintenance record
    const [[record]] = await conn.execute(
      `
      SELECT asset_tag_no
      FROM maintenance_register
      WHERE complaint_id = ?
        AND maintenance_status != 'RESOLVED'
      `,
      [complaintId]
    );

    if (!record) {
      throw new ApiError(
        404,
        'Maintenance record not found or already resolved'
      );
    }

    // 2️⃣ Update maintenance record
    await conn.execute(
      `
      UPDATE maintenance_register
      SET maintenance_status = 'RESOLVED',
          resolved_date = CURDATE(),
          resolution_remarks = ?
      WHERE complaint_id = ?
      `,
      [remarks || null, complaintId]
    );

    // 3️⃣ Restore asset status
    await conn.execute(
      `
      UPDATE asset_master
      SET asset_status = 'AVAILABLE'
      WHERE asset_tag_no = ?
      `,
      [record.asset_tag_no]
    );

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

export const getAssetTypesService = async (filters) => {
  const pool = getPool();
  const { categoryId, assetTypeId } = filters;

  let query = `
    SELECT
      asset_type_id,
      asset_category_id,
      type_name
    FROM asset_type_master
    WHERE 1 = 1
  `;
  const params = [];

  if (categoryId) {
    query += ' AND asset_category_id = ?';
    params.push(categoryId);
  }

  if (assetTypeId) {
    query += ' AND asset_type_id = ?';
    params.push(assetTypeId);
  }

  query += ' ORDER BY type_name';

  const [rows] = await pool.execute(query, params);
  return rows;
};