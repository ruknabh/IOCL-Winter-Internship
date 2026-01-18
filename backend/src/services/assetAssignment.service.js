import getPool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

/* 🔹 ASSIGN ASSET */
export const assignAsset = async (assetTag, userId, startDate, endDate) => {
  const pool = getPool();

  const [[asset]] = await pool.execute(
    `
    SELECT asset_status
    FROM asset_master
    WHERE asset_tag_no = ?
    `,
    [assetTag]
  );

  if (!asset) {
    throw new ApiError(404, "Asset not found");
  }

  if (asset.asset_status === "ASSIGNED") {
    throw new ApiError(400, "Asset is already assigned");
  }

  const [[user]] = await pool.execute(
    `
    SELECT user_id
    FROM user_master
    WHERE user_id = ? AND status = 'ACTIVE'
    `,
    [userId]
  );

  if (!user) {
    throw new ApiError(404, "User not found or inactive");
  }

  if (!startDate || !endDate) {
    throw new ApiError(400, "Start date and end date are required");
  }

  if (new Date(startDate) > new Date(endDate)) {
    throw new ApiError(400, "Start date cannot be after end date");
  }

  await pool.execute(
    `
  UPDATE asset_master
  SET
    issued_to_user_id = ?,
    date_of_issue = ?,
    assignment_end_date = ?,
    asset_status = 'ASSIGNED'
  WHERE asset_tag_no = ?
  `,
    [userId, startDate, endDate, assetTag]
  );
};

/* 🔹 UNASSIGN ASSET */
export const unassignAsset = async (assetTag) => {
  const pool = getPool();

  await pool.execute(
    `
    UPDATE asset_master
    SET
      issued_to_user_id = NULL,
      date_of_issue = NULL,
      assignment_end_date = NULL,
      asset_status = 'AVAILABLE'
    WHERE asset_tag_no = ?
    `,
    [assetTag]
  );
};

/* 🔹 AUTO-UNASSIGN EXPIRED ASSETS */
export const autoUnassignExpiredAssets = async () => {
  const pool = getPool();

  await pool.execute(
    `
    UPDATE asset_master
    SET
      issued_to_user_id = NULL,
      date_of_issue = NULL,
      assignment_end_date = NULL,
      asset_status = 'AVAILABLE'
    WHERE
      asset_status = 'ASSIGNED'
      AND assignment_end_date IS NOT NULL
      AND assignment_end_date < CURDATE()
    `
  );
};

/* 🔹 GET CURRENT ASSIGNMENT */
export const getCurrentAssignment = async (assetTag) => {
  const pool = getPool();

  const [[assignment]] = await pool.execute(
    `
    SELECT
      a.asset_tag_no,
      a.asset_status,
      a.date_of_issue,
      a.assignment_end_date,
      u.user_id,
      u.full_name,
      u.department,
      u.designation
    FROM asset_master a
    LEFT JOIN user_master u
      ON a.issued_to_user_id = u.user_id
    WHERE a.asset_tag_no = ?
    `,
    [assetTag]
  );

  if (!assignment) {
    throw new ApiError(404, "Asset not found");
  }

  return assignment;
};
