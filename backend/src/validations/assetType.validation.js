
export const getAssetTypeValidation = (query) => {
  const { categoryId, assetTypeId } = query;

  if (categoryId && categoryId.length > 10)
    return 'Invalid categoryId';

  if (assetTypeId && assetTypeId.length > 10)
    return 'Invalid assetTypeId';

  return null;
};
