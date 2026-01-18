export const generateNextAssetTag = (lastTag) => {
  const PREFIX = 'BGR/IS/';
  const MAX_LIMIT = 9999;

  if (!lastTag) {
    return `${PREFIX}0001`;
  }

  const lastNumber = parseInt(lastTag.split('/').pop(), 10);

  if (lastNumber >= MAX_LIMIT) {
    throw new Error('Asset tag limit exceeded (BGR/IS/9999)');
  }

  const nextNumber = lastNumber + 1;
  const padded = String(nextNumber).padStart(4, '0');

  return `${PREFIX}${padded}`;
};
