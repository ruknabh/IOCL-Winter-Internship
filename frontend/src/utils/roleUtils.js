/**
 * 🔹 Admin check
 */
export const isAdmin = (role) => role === 'ADMIN';

/**
 * 🔹 Maintainer check
 * Admin is always allowed to act as maintainer
 */
export const isMaintainer = (role) =>
  role === 'MAINTAINER' || role === 'ADMIN';

/**
 * 🔹 Any logged-in user can raise maintenance
 * (Backend enforces this as well)
 */
export const canRaiseMaintenance = (role) =>
  ['USER', 'MAINTAINER', 'ADMIN'].includes(role);
