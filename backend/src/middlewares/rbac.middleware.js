import ApiError from '../utils/ApiError.js';
import { ROLES } from '../utils/roles.js';

export const requireAdmin = (req, res, next) => {
  if (!req.user || !req.user.role) {
    throw new ApiError(401, 'User not authenticated');
  }

  if (req.user.role !== ROLES.ADMIN) {
    throw new ApiError(403, 'Admin access required');
  }

  next();
};


export const requireMaintainer = (req, res, next) => {
  if (!req.user || !req.user.role) {
    throw new ApiError(401, 'User not authenticated');
  }

  if (
    req.user.role !== ROLES.MAINTAINER &&
    req.user.role !== ROLES.ADMIN
  ) {
    throw new ApiError(403, 'Maintainer access required');
  }

  next();
};


export const requireUser = (req, res, next) => {
  if (!Object.values(ROLES).includes(req.user.role)) {
    throw new ApiError(403, 'Invalid role');
  }
  next();
};
