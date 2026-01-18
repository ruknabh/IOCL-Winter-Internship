import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';

import {
  createMaintenanceService,
  getMaintenanceListService,
  resolveMaintenanceService,
  markAssetUnderMaintenanceService
} from '../services/maintenance.service.js';

/**
 * 🔹 CREATE (RAISE) MAINTENANCE
 * Any logged-in user
 */
export const createMaintenance = asyncHandler(async (req, res) => {
  const { asset_tag_no, complaint_description } = req.body;
  const reported_by_user_id = req.user.userId;

  if (!asset_tag_no || !complaint_description) {
    throw new ApiError(400, 'Required fields missing');
  }

  await createMaintenanceService({
    asset_tag_no,
    complaint_description,
    reported_by_user_id
  });

  res.status(201).json(
    new ApiResponse(201, null, 'Maintenance request created')
  );
});


/**
 * 🔹 GET MAINTENANCE LIST
 * Authoritative data for UI
 */
export const getMaintenanceList = asyncHandler(async (req, res) => {
  const records = await getMaintenanceListService();

  res.status(200).json(
    new ApiResponse(200, records, 'Maintenance records fetched')
  );
});


/**
 * 🔹 MOVE ASSET TO UNDER MAINTENANCE
 * Maintainer / Admin only
 */
export const markUnderMaintenance = asyncHandler(async (req, res) => {
  const { complaint_id } = req.body;

  if (!complaint_id) {
    throw new ApiError(400, 'complaint_id is required');
  }

  await markAssetUnderMaintenanceService(complaint_id);

  res.status(200).json(
    new ApiResponse(200, null, 'Asset moved to maintenance')
  );
});


/**
 * 🔹 RESOLVE MAINTENANCE
 * Maintainer / Admin only
 */
export const resolveMaintenance = asyncHandler(async (req, res) => {
  const { remarks } = req.body;
  const { complaintId } = req.params;

  await resolveMaintenanceService(req.params.complaintId, remarks);

  res.status(200).json(
    new ApiResponse(200, null, 'Maintenance resolved successfully')
  );
});
