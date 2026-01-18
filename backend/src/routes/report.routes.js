import express from 'express';
import {
  getDashboardKPIs,
  getAssetsByCategory,
  getMaintenanceStatus
} from '../controllers/report.controller.js';

const router = express.Router();

router.get('/dashboard', getDashboardKPIs);
router.get('/assets-by-category', getAssetsByCategory);
router.get('/maintenance-status', getMaintenanceStatus);

export default router;
