import express from 'express';
import {
  createMaintenance,
  getMaintenanceList,
  resolveMaintenance,
  markUnderMaintenance
} from '../controllers/maintenance.controller.js';

import { attachUserContext } from '../middlewares/auth.middleware.js';
import {
  requireMaintainer,
  requireUser
} from '../middlewares/rbac.middleware.js';

const router = express.Router();

/**
 * 🔹 Raise maintenance complaint
 * Any logged-in user
 */
router.post(
  '/',
  attachUserContext,
  requireUser,
  createMaintenance
);

/**
 * 🔹 Get maintenance list
 * Any logged-in user (read-only)
 */
router.get(
  '/',
  attachUserContext,
  requireUser,
  getMaintenanceList
);

/**
 * 🔹 Move asset to maintenance
 * Maintainer / Admin only
 */
router.patch(
  '/asset/under-maintenance',
  attachUserContext,
  requireMaintainer,
  markUnderMaintenance
);

/**
 * 🔹 Resolve maintenance
 * Maintainer / Admin only
 */
router.patch(
  '/:complaintId/resolve',
  attachUserContext,
  requireMaintainer,
  resolveMaintenance
);

export default router;
