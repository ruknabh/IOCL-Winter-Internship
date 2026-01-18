import getPool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

/**
 * 🔹 CREATE MAINTENANCE (Raise complaint)
 * - Only creates a complaint
 * - Does NOT touch asset status
 */
export const createMaintenanceService = async (data) => {
  const pool = getPool();

  const { asset_tag_no, reported_by_user_id, complaint_description } = data;

  await pool.execute(
    `
    INSERT INTO maintenance_register (
      asset_tag_no,
      reported_by_user_id,
      complaint_date,
      complaint_description,
      maintenance_status
    ) VALUES (?, ?, CURDATE(), ?, 'OPEN')
    `,
    [asset_tag_no, reported_by_user_id, complaint_description]
  );
};

/**
 * 🔹 LIST MAINTENANCE (Authoritative view)
 * - Returns complaint + asset status together
 */
export const getMaintenanceListService = async () => {
  const pool = getPool();

  const [rows] = await pool.execute(
    `
    SELECT
  m.complaint_id,
  m.asset_tag_no,
  m.complaint_date,
  m.complaint_description,
  m.maintenance_status,
  m.is_active,
  m.resolved_date,
  m.resolution_remarks,
  a.asset_status
  FROM maintenance_register m
  JOIN asset_master a
  ON a.asset_tag_no = m.asset_tag_no
  ORDER BY m.complaint_date DESC

    `
  );

  return rows;
};

/**
 * 🔹 MOVE ASSET TO UNDER MAINTENANCE (Maintainer/Admin)
 * Rules:
 * - Asset must NOT already be MAINTENANCE or SCRAP
 * - Latest OPEN complaint is moved to IN_PROGRESS
 */
export const markAssetUnderMaintenanceService = async (complaintId) => {
  const pool = getPool();
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    // 1️⃣ Find asset for this complaint
    const [[complaint]] = await conn.execute(
      `
      SELECT asset_tag_no
      FROM maintenance_register
      WHERE complaint_id = ?
        AND maintenance_status = 'OPEN'
      `,
      [complaintId]
    );

    if (!complaint) {
      throw new ApiError(404, "Open maintenance complaint not found");
    }

    const assetTag = complaint.asset_tag_no;

    // 2️⃣ Deactivate other complaints for same asset
    await conn.execute(
      `
      UPDATE maintenance_register
      SET is_active = 0
      WHERE asset_tag_no = ?
      `,
      [assetTag]
    );

    // 3️⃣ Activate this complaint
    await conn.execute(
      `
      UPDATE maintenance_register
      SET is_active = 1
      WHERE complaint_id = ?
      `,
      [complaintId]
    );

    // 4️⃣ Move asset to MAINTENANCE
    await conn.execute(
      `
      UPDATE asset_master
      SET asset_status = 'MAINTENANCE'
      WHERE asset_tag_no = ?
      `,
      [assetTag]
    );

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

/**
 * 🔹 RESOLVE MAINTENANCE
 * Rules:
 * - Only IN_PROGRESS complaints can be resolved
 * - Asset is released back to AVAILABLE
 */
export const resolveMaintenanceService = async (complaintId, remarks) => {
  const pool = getPool();
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    // 1️⃣ Get active complaint
    const [[complaint]] = await conn.execute(
      `
      SELECT asset_tag_no
      FROM maintenance_register
      WHERE complaint_id = ?
        AND maintenance_status = 'OPEN'
        AND is_active = 1
      `,
      [complaintId]
    );

    if (!complaint) {
      throw new ApiError(
        400,
        "Only active maintenance complaint can be resolved"
      );
    }

    const assetTag = complaint.asset_tag_no;

    // 2️⃣ Resolve complaint
    await conn.execute(
      `
      UPDATE maintenance_register
      SET maintenance_status = 'RESOLVED',
          resolved_date = CURDATE(),
          resolution_remarks = ?,
          is_active = 0
      WHERE complaint_id = ?
      `,
      [remarks || null, complaintId]
    );

    // 3️⃣ Release asset
    await conn.execute(
      `
      UPDATE asset_master
      SET asset_status = 'AVAILABLE'
      WHERE asset_tag_no = ?
      `,
      [assetTag]
    );

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};
