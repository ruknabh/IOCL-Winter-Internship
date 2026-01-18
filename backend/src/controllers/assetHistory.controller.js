import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { getAssetHistoryService } from "../services/assetHistory.service.js";

export const getAssetHistory = asyncHandler(async (req, res) => {
  const { assetTag } = req.params;

  const data = await getAssetHistoryService(assetTag);

  res.status(200).json(
    new ApiResponse(200, data, "Asset history fetched")
  );
});
