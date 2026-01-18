import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import { getCategoriesService } from '../services/category.service.js';

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await getCategoriesService();
  res.status(200).json(new ApiResponse(200, categories));
});
