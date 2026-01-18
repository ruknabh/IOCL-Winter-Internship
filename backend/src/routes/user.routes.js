import express from 'express';
import {
  loginUser,
  signupUser,
  getUsers
} from '../controllers/user.controller.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = express.Router();

/* AUTH */
router.post('/login', asyncHandler(loginUser));
router.post('/signup', asyncHandler(signupUser));

/* READ USERS (for asset assignment) */
router.get('/', asyncHandler(getUsers));

export default router;
