import express from 'express';
import { getAssetTypes } from '../controllers/assetType.controller.js';
import validate from '../middlewares/validate.middleware.js';
import { getAssetTypeValidation } from '../validations/assetType.validation.js';

const router = express.Router();

router.get(
  '/',
  validate(getAssetTypeValidation, 'query'),
  getAssetTypes
);

export default router;
