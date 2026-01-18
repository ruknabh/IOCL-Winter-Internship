import getPool from "../config/db.js";
import ApiError from "../utils/ApiError.js";
import { generateNextAssetTag } from "../utils/assetTagGenerator.js";

/* ---------------- CREATE ASSET ---------------- */
export const createAssetService = async (assetData) => {
  const pool = getPool();
  const {
    asset_category_id,
    asset_type_id,
    serial_number,
    make,
    model,
    description,
    procurement_date,
    warranty_expiry_date,
  } = assetData;

  const [rows] = await pool.execute(
    `
    SELECT asset_tag_no
    FROM asset_master
    WHERE asset_tag_no LIKE 'BGR/IS/%'
    ORDER BY asset_tag_no DESC
    LIMIT 1
    `
  );

  const lastTag = rows.length ? rows[0].asset_tag_no : null;
  const newAssetTag = generateNextAssetTag(lastTag);

  try {
    await pool.execute(
      `
      INSERT INTO asset_master (
        asset_tag_no,
        asset_category_id,
        asset_type_id,
        serial_number,
        make,
        model,
        description,
        procurement_date,
        warranty_expiry_date,
        asset_status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'AVAILABLE')
      `,
      [
        newAssetTag,
        asset_category_id,
        asset_type_id,
        serial_number || null,
        make || null,
        model || null,
        description || null,
        procurement_date || null,
        warranty_expiry_date || null,
      ]
    );

    return newAssetTag;
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      throw new ApiError(409, "Duplicate asset tag generated");
    }
    throw error;
  }
};

/* ---------------- GET ASSETS (WITH AUTO-UNASSIGN) ---------------- */
export const getAssetsService = async (filters) => {
  const pool = getPool();

  // ✅ Auto-unassign expired assets (no circular import)
  await pool.execute(`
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
  `);

  const { categoryId, typeId, status } = filters;

  let query = `
    SELECT 
      asset_tag_no,
      asset_category_id,
      asset_type_id,
      make,
      model,
      asset_status,
      issued_to_user_id
    FROM asset_master
    WHERE 1 = 1
  `;
  const params = [];

  if (categoryId) {
    query += " AND asset_category_id = ?";
    params.push(categoryId);
  }

  if (typeId) {
    query += " AND asset_type_id = ?";
    params.push(typeId);
  }

  if (status) {
    query += " AND asset_status = ?";
    params.push(status);
  }

  query += " ORDER BY asset_tag_no";

  const [rows] = await pool.execute(query, params);
  return rows;
};

/* ---------------- GET ASSET BY TAG ---------------- */
export const getAssetByTagService = async (assetTag) => {
  const pool = getPool();
  const [rows] = await pool.execute(
    "SELECT * FROM asset_master WHERE asset_tag_no = ?",
    [assetTag]
  );

  if (!rows.length) {
    throw new ApiError(404, "Asset not found");
  }

  return rows[0];
};

/* ---------------- UPDATE ASSET ---------------- */
export const updateAssetService = async (assetTag, data) => {
  const pool = getPool();
  const allowedFields = [
    "serial_number",
    "make",
    "model",
    "description",
    "warranty_expiry_date",
  ];

  const updates = [];
  const params = [];

  for (const field of allowedFields) {
    if (data[field] !== undefined && data[field] !== "") {
      updates.push(`${field} = ?`);
      params.push(data[field]);
    }
  }

  if (!updates.length) {
    throw new ApiError(400, "No valid fields provided for update");
  }

  params.push(assetTag);

  const [result] = await pool.execute(
    `UPDATE asset_master SET ${updates.join(", ")} WHERE asset_tag_no = ?`,
    params
  );

  if (result.affectedRows === 0) {
    throw new ApiError(404, "Asset not found");
  }
};

/* ---------------- SCRAP ASSET ---------------- */
export const scrapAssetService = async (assetTag, reason) => {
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

  // ✅ Admin allowed to scrap even if ASSIGNED
  await pool.execute(
    `
    UPDATE asset_master
    SET
      asset_status = 'SCRAP',
      scrap_date = CURDATE(),
      scrap_reason = ?
    WHERE asset_tag_no = ?
    `,
    [reason || null, assetTag]
  );
};

/* ---------------- DELETE ASSET ---------------- */
export const deleteAssetService = async (assetTag) => {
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

  // ✅ Admin can delete even if previously assigned
  await pool.execute(
    `DELETE FROM asset_master WHERE asset_tag_no = ?`,
    [assetTag]
  );
};
