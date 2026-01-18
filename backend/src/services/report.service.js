import getPool from "../config/db.js";

/**
 * Dashboard KPI cards
 */
export const getDashboardKPIsService = async () => {
  const pool = getPool();

  const [[total]] = await pool.execute(
    "SELECT COUNT(*) AS count FROM asset_master"
  );

  const [[assigned]] = await pool.execute(
    "SELECT COUNT(*) AS count FROM asset_master WHERE asset_status = 'ASSIGNED'"
  );

  const [[maintenance]] = await pool.execute(
    "SELECT COUNT(*) AS count FROM asset_master WHERE asset_status = 'MAINTENANCE'"
  );

  const [[scrap]] = await pool.execute(
    "SELECT COUNT(*) AS count FROM asset_master WHERE asset_status = 'SCRAP'"
  );

  return {
    totalAssets: total.count,
    assignedAssets: assigned.count,
    maintenanceAssets: maintenance.count,
    scrapAssets: scrap.count,
  };
};

/**
 * Asset distribution by category
 */
export const getAssetsByCategoryService = async () => {
  const pool = getPool();
  const [rows] = await pool.execute(`
    SELECT 
      asset_category_id,
      COUNT(*) AS count
    FROM asset_master
    GROUP BY asset_category_id
    ORDER BY count DESC
  `);

  return rows;
};

/**
 * Maintenance status overview
 */
export const getMaintenanceStatusService = async () => {
  const pool = getPool();
  const [rows] = await pool.execute(`
    SELECT
    CASE
      WHEN maintenance_status = 'OPEN' AND is_active = 1 THEN 'IN_PROGRESS'
      WHEN maintenance_status = 'OPEN' AND is_active = 0 THEN 'OPEN'
      ELSE maintenance_status
    END AS status,
    COUNT(*) AS count
    FROM maintenance_register
    GROUP BY status
  `);

  return rows;
};
