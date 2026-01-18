import api from './axios';

/**
 * 🔹 Fetch maintenance list
 * Backend is authoritative
 */
export const fetchMaintenanceList = async () => {
  const res = await api.get('/maintenance');
  return res.data.data;
};

/**
 * 🔹 Raise maintenance complaint
 */
export const createMaintenance = async (payload) => {
  const res = await api.post('/maintenance', payload);
  return res.data;
};

/**
 * 🔹 Move asset to maintenance
 * Maintainer / Admin only
 */
export const moveAssetUnderMaintenance = async (complaintId) => {
  return api.patch('/maintenance/asset/under-maintenance', {
    complaint_id: complaintId,
  });
};


/**
 * 🔹 Resolve maintenance
 * Maintainer / Admin only
 */
export const resolveMaintenance = async (complaintId, remarks) => {
  const res = await api.patch(`/maintenance/${complaintId}/resolve`, {
    remarks,
  });
  return res.data;
};
