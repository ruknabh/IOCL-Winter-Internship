import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const fetchAssets = async (filters = {}) => {
  const res = await axios.get(`${API_BASE_URL}/assets`, {
    params: filters
  });
  return res.data.data;
};

// 🔹 Assign / Unassign asset
export const assignAsset = async (assetTag, userId) => {
  return axios.patch(`${API_BASE_URL}/assets/${assetTag}/assign`, {
    user_id: userId
  });
};

export const scrapAsset = (tag, reason) =>
  axios.patch(
    `/assets/${encodeURIComponent(tag)}/scrap`,
    { reason }
  );
