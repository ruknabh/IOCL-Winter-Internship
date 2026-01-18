import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';

import {
  createAssetService,
  getAssetsService,
  getAssetByTagService,
  updateAssetService,
  scrapAssetService,
  deleteAssetService,
} from '../services/asset.service.js';

/* 🔹 CREATE ASSET */
export const createAsset = asyncHandler(async (req, res) => {
  const { asset_category_id, asset_type_id } = req.body;

  if (!asset_category_id || !asset_type_id) {
    throw new ApiError(400, 'Required fields missing');
  }

  const generatedAssetTag = await createAssetService(req.body);

  res.status(201).json(
    new ApiResponse(
      201,
      { asset_tag_no: generatedAssetTag },
      'Asset created successfully'
    )
  );
});

/* 🔹 GET ALL ASSETS */
export const getAssets = asyncHandler(async (req, res) => {
  const assets = await getAssetsService(req.query);
  res.status(200).json(new ApiResponse(200, assets));
});

/* 🔹 GET ASSET BY TAG */
export const getAssetByTag = asyncHandler(async (req, res) => {
  const asset = await getAssetByTagService(req.params.assetTag);
  res.status(200).json(new ApiResponse(200, asset));
});

/* 🔹 UPDATE ASSET DETAILS */
export const updateAsset = asyncHandler(async (req, res) => {
  await updateAssetService(req.params.assetTag, req.body);
  res.status(200).json(
    new ApiResponse(200, null, 'Asset updated successfully')
  );
});

/* 🔹 SCRAP ASSET */
export const scrapAsset = asyncHandler(async (req, res) => {
  const { reason } = req.body;

  await scrapAssetService(req.params.assetTag, reason);

  res.status(200).json(
    new ApiResponse(200, null, 'Asset scrapped successfully')
  );
});

/* 🔹 DELETE ASSET */
export const deleteAsset = asyncHandler(async (req, res) => {
  await deleteAssetService(req.params.assetTag);

  res.status(200).json(
    new ApiResponse(200, null, 'Asset deleted successfully')
  );
});
