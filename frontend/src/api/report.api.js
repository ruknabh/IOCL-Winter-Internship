import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const fetchDashboardKPIs = async () => {
  const res = await axios.get(`${API_BASE_URL}/reports/dashboard`);
  return res.data.data;
};

export const fetchAssetsByCategory = async () => {
  const res = await axios.get(`${API_BASE_URL}/reports/assets-by-category`);
  return res.data.data;
};

export const fetchMaintenanceStatus = async () => {
  const res = await axios.get(`${API_BASE_URL}/reports/maintenance-status`);
  return res.data.data;
};
