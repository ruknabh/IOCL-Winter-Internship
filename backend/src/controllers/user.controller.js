import {
  findUserByIdAndName,
  createUser,
  getUsersService
} from '../services/user.service.js';

import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';

/* ---------------- LOGIN ---------------- */
export const loginUser = async (req, res) => {
  const { user_id, full_name } = req.body;

  if (!user_id || !full_name) {
    throw new ApiError(400, 'User ID and full name required');
  }

  const user = await findUserByIdAndName(user_id, full_name);

  if (!user) {
    throw new ApiError(401, 'Invalid user credentials');
  }

  return res.json(
    new ApiResponse(200, {
      userId: user.user_id,
      fullName: user.full_name,
      role: user.role
    })
  );
};

/* ---------------- SIGNUP ---------------- */
export const signupUser = async (req, res) => {
  const {
    user_id,
    full_name,
    department,
    designation,
    contact_no,
    email,
    role
  } = req.body;

  if (!user_id || !full_name || !role) {
    throw new ApiError(400, 'Required fields missing');
  }

  await createUser({
    user_id,
    full_name,
    department,
    designation,
    contact_no,
    email,
    role
  });

  return res.json(
    new ApiResponse(201, null, 'User created successfully')
  );
};

/* ---------------- GET USERS (NEW) ---------------- */
export const getUsers = async (req, res) => {
  const { search = "" } = req.query;

  const users = await getUsersService(search);

  return res.json(
    new ApiResponse(200, users)
  );
};
