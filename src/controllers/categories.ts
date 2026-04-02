import asyncHandler from "../middleware/async.js";
import { successResponse } from "../utils/responseHandler.js";
import * as categoryService from "../services/category.service.js";
import {
  CreateCategorySchema,
  UpdateCategorySchema,
} from "../utils/validation.js";
import { AdvancedResults } from "../types/express.js";

// desc    Create category (admin only)
// route   POST /api/v1/categories
// access  Private (admin)
export const createCategory = asyncHandler(async (req, res) => {
  const { categoryName } = CreateCategorySchema.parse(req.body);

  const existingCategory = await categoryService.categoryExists(categoryName);
  if (existingCategory) {
    res.status(409);
    throw new Error("Category with this name already exists");
  }

  const categoryData={
    categoryName
  }

  const category = await categoryService.createCategory(categoryData);

  successResponse(res, category, "Category created successfully", 201);
});

// desc    Get all categories
// route   GET /api/v1/categories
// access  Private (vendor/admin)
export const getCategories = asyncHandler(async (req, res) => {
  const categories = await categoryService.findCategories(undefined);

  if (!categories || categories.length === 0) {
    return successResponse(res, [], "No categories found");
  }

  successResponse(res, categories, "Categories retrieved successfully");
});

// desc    Update category (admin only)
// route   PUT /api/v1/categories/:id
// access  Private (admin)
export const updateCategory = asyncHandler(async (req, res) => {
  const { categoryName } = UpdateCategorySchema.parse(req.body);
  const categoryId = parseInt(req.params.id as string);

  if (!categoryId) {
    res.status(400);
    throw new Error("Category ID must be a valid number");
  }

  const category = await categoryService.findCategory({ id: categoryId });

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  // Check if new name already exists
  if (categoryName) {
    const existingCategory = await categoryService.categoryExists(categoryName);

    if (existingCategory && existingCategory.id !== categoryId) {
      res.status(409);
      throw new Error("Category with this name already exists");
    }
  }

  const updatedCategory = await categoryService.updateCategory(categoryId, {
    categoryName: categoryName?.trim(),
  });

  successResponse(res, updatedCategory, "Category updated successfully");
});

// desc    Delete category (admin only)
// route   DELETE /api/v1/categories/:id
// access  Private (admin)
export const deleteCategory = asyncHandler(async (req, res) => {
  const categoryId = parseInt(req.params.id as string);

  if (!categoryId) {
    res.status(400);
    throw new Error("Category ID must be a valid number");
  }

  const category = await categoryService.findCategory({ id: categoryId });

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  await categoryService.deleteCategory(categoryId);

  successResponse(res, {}, "Category deleted successfully");
});

// controllers/category.controller.ts
export const getProductsByCategory = asyncHandler(async (req, res) => {
  const advancedResults = (res as any).advancedResults as AdvancedResults;

  if (!advancedResults) {
    res.status(500);
    throw new Error("Advanced results not available");
  }

  const { categoryId, categoryName, ...rest } = advancedResults;

  successResponse(
    res,
    {
      categoryId,
      categoryName,
      pagination: {
        page: rest.page,
        limit: rest.count,
        total: rest.total,
        pages: rest.pages,
      },
      productCount: rest.count,
      products: rest.data,
    },
    `${categoryName} products retrieved successfully`,
  );
});
