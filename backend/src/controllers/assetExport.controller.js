import asyncHandler from '../utils/asyncHandler.js';
import { exportAssetsToExcel } from '../services/assetExport.service.js';

export const exportAssetsExcel = asyncHandler(async (req, res) => {
  const workbook = await exportAssetsToExcel(req.query);

  res.setHeader(
    'Content-Type',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  );
  res.setHeader(
    'Content-Disposition',
    'attachment; filename=assets.xlsx'
  );

  await workbook.xlsx.write(res);
  res.end();
});
