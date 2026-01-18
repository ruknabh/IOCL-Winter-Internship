import express from 'express';
import validate from '../middlewares/validate.middleware.js';

import {
  createAsset,
  getAssets,
  getAssetByTag,
  updateAsset,
  scrapAsset,
  deleteAsset
} from '../controllers/asset.controller.js';

import {
  assignAssetController,
  unassignAssetController,
  getAssetAssignmentController
} from '../controllers/assetAssignment.controller.js';

import { getAssetHistory } from '../controllers/assetHistory.controller.js';
import {
  createAssetValidation,
  updateAssetValidation
} from '../validations/asset.validation.js';

import { attachUserContext } from '../middlewares/auth.middleware.js';
import { requireAdmin } from '../middlewares/rbac.middleware.js';

import { exportAssetsExcel } from '../controllers/assetExport.controller.js';
import { exportAssetHistoryPdf } from '../controllers/assetHistoryExport.controller.js';
import { exportAssetListPdf } from "../controllers/assetListExport.controller.js";

const router = express.Router();

/* 🔹 READ ROUTES */
router.get('/', getAssets);
router.get('/export/excel', exportAssetsExcel);
router.get("/export/pdf", exportAssetListPdf);
router.get('/:assetTag/history/export/pdf', exportAssetHistoryPdf);
router.get('/:assetTag/history', getAssetHistory);
router.get('/:assetTag', getAssetByTag);

/* 🔹 CREATE ASSET */
router.post(
  '/',
  validate(createAssetValidation, 'body'),
  createAsset
);

/* 🔹 UPDATE ASSET */
router.put(
  '/:assetTag',
  validate(updateAssetValidation, 'body'),
  updateAsset
);

/* 🔹 ADVANCED ASSIGNMENT (ADMIN ONLY) */
router.post(
  '/:assetTag/assign-advanced',
  attachUserContext,
  requireAdmin,
  assignAssetController
);

router.post(
  '/:assetTag/unassign',
  attachUserContext,
  requireAdmin,
  unassignAssetController
);

router.get(
  '/:assetTag/assignment',
  attachUserContext,
  requireAdmin,
  getAssetAssignmentController
);

/* 🔹 SCRAP & DELETE */
router.patch('/:assetTag/scrap', scrapAsset);
router.delete('/:assetTag', deleteAsset);

/* 🔹 TEST */
router.get('/__test', (req, res) => {
  res.send('Asset routes working');
});

export default router;
