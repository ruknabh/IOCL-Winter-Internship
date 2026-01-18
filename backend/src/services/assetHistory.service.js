import getPool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

export const getAssetHistoryService = async (assetTag) => {
  const pool = getPool();

  // 1️⃣ Asset basic info
  const [[asset]] = await pool.execute(
    `
    SELECT
      asset_tag_no,
      asset_category_id,
      asset_type_id,
      make,
      model,
      asset_status,
      issued_to_user_id,
      procurement_date,
      scrap_date,
      scrap_reason
    FROM asset_master
    WHERE asset_tag_no = ?
    `,
    [assetTag]
  );

  if (!asset) {
    throw new ApiError(404, "Asset not found");
  }

  // 2️⃣ Maintenance history
  const [maintenance] = await pool.execute(
    `
    SELECT
      complaint_id,
      complaint_date,
      complaint_description,
      maintenance_status,
      resolved_date,
      resolution_remarks
    FROM maintenance_register
    WHERE asset_tag_no = ?
    ORDER BY complaint_date DESC
    `,
    [assetTag]
  );

  return {
    asset,
    maintenance,
  };
};
