// 🔹 CREATE ASSET VALIDATION (AUTO TAG ENABLED)
export const createAssetValidation = (data) => {
  const {
    asset_category_id,
    asset_type_id,
  } = data;

 

  if (!asset_category_id) return 'asset_category_id is required';
  if (!asset_type_id) return 'asset_type_id is required';

  return null;
};

// 🔹 UPDATE ASSET VALIDATION (UNCHANGED)
export const updateAssetValidation = (data) => {
  if (!Object.keys(data).length) {
    return 'At least one field is required for update';
  }
  return null;
};

// 🔹 UPDATE STATUS VALIDATION (UNCHANGED)
export const updateAssetStatusValidation = (data) => {
  const allowed = ['AVAILABLE', 'ISSUED', 'MAINTENANCE', 'SCRAP'];

  if (!allowed.includes(data.status)) {
    return 'Invalid asset status';
  }

  return null;
};
