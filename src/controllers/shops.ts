import asyncHandler from "../middleware/async.js";
import { successResponse } from "../utils/responseHandler.js";
import { CreateShopSchema, UpdateShopSchema } from "../utils/validation.js";
import * as shopService from "../services/shop.service.js";
import { prisma } from "../prisma/client.js";
import {
  deleteFromCloudinary,
  uploadOnCloudinary,
} from "../utils/cloudinary.js";
import { ensureUser } from "../utils/helpers.js";

const { SHOP_FULL, SHOP_BASIC, SHOP_MINIMAL } = shopService.selectConfigs;

// desc    Get single shop
// route   GET /api/v1/shops/:id
// access  Public
export const getShop = asyncHandler(async (req, res) => {
  const shopId = parseInt(req.params.id as string);

  const shop = await shopService.findShop({ id: shopId });

  if (!shop) {
    res.status(404);
    throw new Error("Shop not found");
  }

  successResponse(res, shop, "Shop retrieved successfully");
});

// desc    Create shops
// route   POST /api/v1/shops/
// access  Private
export const createShop = asyncHandler(async (req, res) => {
  ensureUser(req.user);

  //  Check if image uploaded FIRST
  if (!req.file) {
    res.status(400);
    throw new Error("Image is required");
  }

  const { name, address } = CreateShopSchema.parse(req.body);

  const userShop = await shopService.findShop(
    { userId: req.user.id },
  
  );

  if (userShop) {
    res.status(400);
    throw new Error("You have already created a shop");
  }

  const existingName = await shopService.findShop({ name });

  if (existingName) {
    res.status(409);
    throw new Error("Shop name is already taken");
  }

  //  Upload image to Cloudinary
  let cloudinaryResponse;
  try {
    cloudinaryResponse = await uploadOnCloudinary(req.file.path);
  } catch (error) {
    res.status(500);
    throw new Error("Failed to upload image to Cloudinary");
  }

  if (!cloudinaryResponse) {
    res.status(500);
    throw new Error("Failed to upload image to Cloudinary");
  }

  //  Create shop with image
  const shop = await shopService.createShop(
    {
      name,
      address,
      shopImage: cloudinaryResponse.secure_url,
      cloudinaryPublicId: cloudinaryResponse.public_id,
      user: { connect: { id: req.user.id } },
    },
  );

  //  Update user role to vendor
  await prisma.user.update({
    where: { id: req.user.id },
    data: {
      role: "vendor",
    },
  });

  successResponse(res, shop, "Shop created successfully with image", 201);
});

// @desc    Upload shop image
// @route   PUT /api/v1/shops/:id/image
// @access  Private
export const uploadShopImage = asyncHandler(async (req, res) => {
  ensureUser(req.user);

  const shopId = parseInt(req.params.id as string);

  // Verify file exists
  if (!req.file) {
    res.status(400);
    throw new Error("Please upload an image file");
  }

  const shop = await shopService.findShop({ id: shopId });
  if (!shop) {
    res.status(404);
    throw new Error("Shop not found");
  }

  // Verify ownership
  if (shop.userId !== req.user.id) {
    res.status(403);
    throw new Error("You are not authorized to update this shop");
  }

  // Delete old image from Cloudinary if exists
  if (shop.cloudinaryPublicId) {
    await deleteFromCloudinary(shop.cloudinaryPublicId);
  }

  // Upload new image to Cloudinary
  const cloudinaryResponse = await uploadOnCloudinary(req.file.path);

  if (!cloudinaryResponse) {
    res.status(500);
    throw new Error(
      "Failed to upload image to Cloudinary. Check server logs for details.",
    );
  }

  // Update shop with new image and publicId
  const updatedShop = await shopService.updateShop(
    shopId,
    {
      shopImage: cloudinaryResponse.secure_url,
      cloudinaryPublicId: cloudinaryResponse.public_id,
    },
  );

  successResponse(res, updatedShop, "Shop image uploaded successfully");
});

// @desc    Delete shop image
// @route   DELETE /api/v1/shops/:id/image
// @access  Private
export const deleteShopImage = asyncHandler(async (req, res) => {
  ensureUser(req.user);
  const shopId = parseInt(req.params.id as string);

  //  Get shop (not just image)
  const shop = await shopService.findShop({ id: shopId });

  if (!shop) {
    res.status(404);
    throw new Error("Shop not found");
  }

  //  Verify ownership
  if (shop.userId !== req.user.id) {
    res.status(403);
    throw new Error("You are not authorized to delete this shop image");
  }

  //  Check if image exists
  if (!shop.cloudinaryPublicId) {
    res.status(404);
    throw new Error("No image found for this shop");
  }

  //  Delete from Cloudinary
  await deleteFromCloudinary(shop.cloudinaryPublicId);

  //  Clear image from database (don't delete shop!)
  const updatedShop = await shopService.clearShopImage(shopId);

  successResponse(res, updatedShop, "Shop image deleted successfully");
});

// desc    Update shop
// route   PUT /api/v1/shops/:id
// access  Private
export const updateShop = asyncHandler(async (req, res) => {
  ensureUser(req.user);

  const shopId = parseInt(req.params.id as string);

  const shop = await shopService.findShop({ id: shopId });
  if (!shop) {
    res.status(404);
    throw new Error("Shop not found");
  }

  if (shop.userId !== req.user.id) {
    res.status(403);
    throw new Error("You are not authorized to update this shop");
  }

  const validatedData = UpdateShopSchema.parse(req.body);
  const { name, address } = validatedData;

  if (name && name !== shop.name) {
    const existingShop = await shopService.findShop({ name });
    if (existingShop) {
      res.status(409);
      throw new Error("Shop name is already taken");
    }
  }

  const updatedShop = await shopService.updateShop(
    shopId,
    { name, address },
  );
  successResponse(res, updatedShop, "Shop updated successfully");
});

// desc    Delete shop by admin
// route   Delete /api/v1/shops/:id
// access  Private (admin only)
export const deleteShop = asyncHandler(async (req, res) => {
  ensureUser(req.user);

  const shopId = parseInt(req.params.id as string);

  // Find the shop
  const shop = await shopService.findShop({ id: shopId });
  if (!shop) {
    res.status(404);
    throw new Error("Shop not found");
  }

  // Delete image from Cloudinary if it exists
  if (shop.cloudinaryPublicId) {
    await deleteFromCloudinary(shop.cloudinaryPublicId);
  }

  // Delete the shop from database
  await shopService.deleteShop(shopId);

  successResponse(res, null, "Shop deleted successfully");
});
