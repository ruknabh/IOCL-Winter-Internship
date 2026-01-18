import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import { getAssetTypesService } from '../services/assetType.service.js';

export const getAssetTypes = asyncHandler(async (req, res) => {
  const assetTypes = await getAssetTypesService(req.query);
  res.status(200).json(new ApiResponse(200, assetTypes));
});
