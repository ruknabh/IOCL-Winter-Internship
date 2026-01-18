import axiosInstance from "./axios";

/**
 * Assign asset to a user (ADMIN only)
 */
export const assignAssetToUser = async ({
  assetTag,
  userId,
  startDate,
  endDate,
}) => {
  const safeAssetTag = encodeURIComponent(assetTag);

  const response = await axiosInstance.post(
    `/assets/${safeAssetTag}/assign-advanced`,
    {
      userId,
      startDate,
      endDate,
    }
  );

  return response.data;
};

/**
 * Unassign asset from user (ADMIN only)
 */
export const unassignAssetFromUser = async (assetTag) => {
  const safeAssetTag = encodeURIComponent(assetTag);

  const response = await axiosInstance.post(
    `/assets/${safeAssetTag}/unassign`
  );

  return response.data;
};

/**
 * Get current assignment details of an asset
 */
export const getAssetAssignment = async (assetTag) => {
  const safeAssetTag = encodeURIComponent(assetTag);

  const response = await axiosInstance.get(
    `/assets/${safeAssetTag}/assignment`
  );

  return response.data;
};
