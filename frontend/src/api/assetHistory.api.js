import api from "./axios";

export const fetchAssetHistory = async (assetTag) => {
  const res = await api.get(`/assets/${encodeURIComponent(assetTag)}/history`);
  return res.data.data;
};
