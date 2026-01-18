export const attachUserContext = (req, res, next) => {
  console.log('🧠 HEADERS:', req.headers);

  const userId = req.headers['x-user-id'];
  const role = req.headers['x-user-role'];

  if (!userId || !role) {
    console.error('❌ USER CONTEXT MISSING');
    return next(new ApiError(401, 'User context missing'));
  }

  req.user = { userId, role };
  next();
};
