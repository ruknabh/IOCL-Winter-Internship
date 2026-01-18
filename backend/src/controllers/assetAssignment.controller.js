import {
  assignAsset,
  unassignAsset,
  getCurrentAssignment,
} from "../services/assetAssignment.service.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

export const assignAssetController = asyncHandler(async (req, res) => {
  const { assetTag } = req.params;
  const { userId, startDate, endDate } = req.body;

  await assignAsset(assetTag, userId, startDate, endDate);

  res.status(200).json(
    new ApiResponse(200, null, "Asset assigned successfully")
  );
});

export const unassignAssetController = asyncHandler(async (req, res) => {
  const { assetTag } = req.params;

  await unassignAsset(assetTag);

  res.status(200).json(
    new ApiResponse(200, null, "Asset unassigned successfully")
  );
});

export const getAssetAssignmentController = asyncHandler(async (req, res) => {
  const { assetTag } = req.params;

  const assignment = await getCurrentAssignment(assetTag);

  res.status(200).json(
    new ApiResponse(200, assignment, "Assignment fetched successfully")
  );
});
