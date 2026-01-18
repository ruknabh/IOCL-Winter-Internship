import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

import {
  getDashboardKPIsService,
  getAssetsByCategoryService,
  getMaintenanceStatusService
} from '../services/report.service.js';

/**
 * GET /api/reports/dashboard
 */
export const getDashboardKPIs = asyncHandler(async (req, res) => {
  const data = await getDashboardKPIsService();
  res.status(200).json(new ApiResponse(200, data));
});

/**
 * GET /api/reports/assets-by-category
 */
export const getAssetsByCategory = asyncHandler(async (req, res) => {
  const data = await getAssetsByCategoryService();
  res.status(200).json(new ApiResponse(200, data));
});

/**
 * GET /api/reports/maintenance-status
 */
export const getMaintenanceStatus = asyncHandler(async (req, res) => {
  const data = await getMaintenanceStatusService();
  res.status(200).json(new ApiResponse(200, data));
});
