import ExcelJS from 'exceljs';
import getPool from '../config/db.js';

export const exportAssetsToExcel = async (filters) => {
  const pool = getPool();

  let query = `
    SELECT
      asset_tag_no,
      asset_category_id,
      asset_type_id,
      make,
      model,
      asset_status
    FROM asset_master
    WHERE 1=1
  `;
  const params = [];

  if (filters.categoryId) {
    query += ' AND asset_category_id = ?';
    params.push(filters.categoryId);
  }

  if (filters.status) {
    query += ' AND asset_status = ?';
    params.push(filters.status);
  }

  const [rows] = await pool.execute(query, params);

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Assets');

  sheet.columns = [
    { header: 'Asset Tag', key: 'asset_tag_no', width: 20 },
    { header: 'Category', key: 'asset_category_id', width: 15 },
    { header: 'Type', key: 'asset_type_id', width: 15 },
    { header: 'Make', key: 'make', width: 15 },
    { header: 'Model', key: 'model', width: 15 },
    { header: 'Status', key: 'asset_status', width: 15 },
  ];

  rows.forEach(row => sheet.addRow(row));

  return workbook;
};
