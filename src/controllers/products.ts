import asyncHandler from "../middleware/async.js";
import { successResponse } from "../utils/responseHandler.js";
import * as productService from "../services/product.service.js";
import * as categoryService from "../services/category.service.js";
import type { AdvancedResults } from "../types/express.js";
import {
  ensureUser,
  getShopOrThrow,
  parseCategoryIds,
  processAndSaveImages,
  verifyShopOwnership,
} from "../utils/helpers.js";
import { deleteFromCloudinary } from "../utils/cloudinary.js";

const { PRODUCT_FULL, PRODUCT_BASIC } = productService.selectConfigs;

// desc    Get all products
// route   GET /api/v1/products
// route   GET /api/v1/shops/:shopId/products
// access  Public
export const getProducts = asyncHandler(async (req, res) => {
  const advancedResults = (res as any).advancedResults as AdvancedResults;

  if (!advancedResults) {
    res.status(500);
    throw new Error("Advanced results not available");
  }

  //  Always use advancedResults (works for both /products and /shops/:shopId/products)
  successResponse(res, advancedResults, "Products retrieved successfully");
});

// desc    Get single product
// route   GET /api/v1/products/:id
// access  Public
export const getProduct = asyncHandler(async (req, res) => {
  const productId = parseInt(req.params.id as string);

  const product = await productService.findProduct(
    { id: productId },
    PRODUCT_FULL,
  );

  if (!product) {
    res.status(404);
    throw new Error(`No product with the id of ${productId}`);
  }

  successResponse(res, product, "Product retrieved successfully");
});

// desc    Create product with categories (images required)
// route   POST /api/v1/shops/:shopId/products
// access  Private (vendor/admin)
export const createProduct = asyncHandler(async (req, res) => {
  const user = ensureUser(req.user);
  const shopId = parseInt(req.params.shopId as string);

  if (!req.files || (req.files as any[]).length === 0) {
    res.status(400);
    throw new Error("Image is required");
  }

  const shop = await getShopOrThrow(shopId);
  verifyShopOwnership(shop, user.id, user.role, "add products");

  const categoryIds = parseCategoryIds(req.body.categoryIds);

  // Validate that all categories exist
  for (const categoryId of categoryIds) {
    const category = await categoryService.findCategory({ id: categoryId });
    if (!category) {
      res.status(404);
      throw new Error(`Category with ID ${categoryId} not found`);
    }
  }

  const productData = {
    productName: req.body.productName,
    description: req.body.description,
    brand: req.body.brand,
    originalPrice: parseFloat(req.body.price),
    countInStock: parseInt(req.body.countInStock),
    rating: req.body.rating ? parseFloat(req.body.rating) : 0,
    shop: {
      connect: { id: shopId },
    },
    user: {
      connect: { id: user.id },
    },
    ...(categoryIds.length > 0 && {
      categories: {
        connect: categoryIds.map((id) => ({ id })),
      },
    }),
  };

  const product = await productService.createProduct(productData);

  // Upload images
  let images: any[] = [];
  try {
    images = await processAndSaveImages(req.files as any[], product.id);
  } catch (error) {
    await productService.deleteProduct(product.id);
    throw error;
  }

  successResponse(res, product, `Product created successfully`, 201);
});

// @desc    Upload product images
// @route   PUT /api/v1/products/:id/images
// @access  Private (product owner/admin)
export const uploadProductImages = asyncHandler(async (req, res) => {
  const user = ensureUser(req.user);
  const productId = parseInt(req.params.id as string);

  // Add proper validation with status code
  if (!req.files || (req.files as any[]).length === 0) {
    res.status(400);
    throw new Error("Please upload at least one image");
  }

  const product = await productService.findProduct({ id: productId });

  if (!product) {
    res.status(404);
    throw new Error(`No product with the id of ${productId}`);
  }

  const shop = await getShopOrThrow(product.shopId);
  verifyShopOwnership(shop, user.id, user.role, "upload product images");

  const savedImages = await processAndSaveImages(req.files as any[], productId);

  successResponse(
    res,
    { count: savedImages.length, images: savedImages },
    "Product images uploaded successfully",
    200,
  );
});

// @desc    Delete product image
// @route   DELETE /api/v1/products/:id/images/:imageId
// @access  Private (product owner/admin)
export const deleteProductImage = asyncHandler(async (req, res) => {
  const user = ensureUser(req.user);
  const productId = parseInt(req.params.id as string);
  const imageId = parseInt(req.params.imageId as string);

  // Get product
  const product = await productService.findProduct({ id: productId });

  if (!product) {
    res.status(404);
    throw new Error(`No product with the id of ${productId}`);
  }

  // Verify ownership
  const shop = await getShopOrThrow(product.shopId);
  verifyShopOwnership(shop, user.id, user.role, "delete product images");

  // Verify image belongs to the product
  const image = await productService.getProductImage(imageId, productId);

  if (!image) {
    res.status(404);
    throw new Error("Image not found or does not belong to this product");
  }

  if (image.cloudinaryPublicId) {
    await deleteFromCloudinary(image.cloudinaryPublicId);
  }

  await productService.deleteProductImage(imageId);

  successResponse(res, {}, "Product image deleted successfully");
});

// desc    Update product
// route   PUT /api/v1/products/:id
// access  Private (product owner/admin)
// export const updateProduct = asyncHandler(async (req, res) => {
//   const user = ensureUser(req.user);
//   const productId = parseInt(req.params.id as string);

//   const product = await productService.findProduct({ id: productId });

//   if (!product) {
//     res.status(404);
//     throw new Error(`No product with the id of ${productId}`);
//   }

//   const shop = await getShopOrThrow(product.shop.id);

//   verifyShopOwnership(shop, user.id, user.role, "update products");

//   const updatedProduct = await productService.updateProduct(
//     productId,
//     req.body,
//   );

//   successResponse(res, updatedProduct, "Product updated successfully");
// });

export const updateProduct = asyncHandler(async (req, res) => {
  const user = ensureUser(req.user);
  const productId = parseInt(req.params.id as string);

  const product = await productService.findProduct({ id: productId });
  if (!product) {
    res.status(404);
    throw new Error(`No product with the id of ${productId}`);
  }

  const shop = await getShopOrThrow(product.shopId);
  verifyShopOwnership(shop, user.id, user.role, "update products");

  // Build update data
  const updateData: any = {
    originalPrice: parseFloat(req.body.price),
    countInStock: parseInt(req.body.countInStock),
    onSale: req.body.onSale === "true",
  };

  if (req.body.salePrice) {
    updateData.salePrice = parseFloat(req.body.salePrice);
  }

  const updatedProduct = await productService.updateProduct(
    productId,
    updateData,
  );

  // Handle new images if provided
  if (req.files && (req.files as any[]).length > 0) {
    await processAndSaveImages(req.files as any[], productId);
  }

  // Handle categories if provided
  if (req.body.categoryIds) {
    const categoryIds = parseCategoryIds(req.body.categoryIds);
    await categoryService.removeCategoriesFromProduct(productId);
    if (categoryIds.length > 0) {
      await categoryService.addCategoriesToProduct(productId, categoryIds);
    }
  }

  successResponse(res, updatedProduct, "Product updated successfully");
});

// desc    Delete product
// route   DELETE /api/v1/products/:id
// access  Private (product owner/admin)
// export const deleteProduct = asyncHandler(async (req, res) => {
//   const user = ensureUser(req.user);
//   const productId = parseInt(req.params.id as string);

//   const product = await productService.findProduct({ id: productId });

//   if (!product) {
//     res.status(404);
//     throw new Error(`No product with the id of ${productId}`);
//   }

//   const shop = await getShopOrThrow(product.shop.id);

//   verifyShopOwnership(shop, user.id, user.role, "delete products");

//   // Delete all associated images from Cloudinary
//   if (product.productImages && product.productImages.length > 0) {
//     for (const image of product.productImages) {
//       if (image.cloudinaryPublicId) {
//         await deleteFromCloudinary(image.cloudinaryPublicId);
//       }
//     }
//   }

//   await productService.deleteProduct(productId);

//   successResponse(res, {}, "Product deleted successfully");
// });

export const deleteProduct = asyncHandler(async (req, res) => {
  const user = ensureUser(req.user);
  const productId = parseInt(req.params.id as string);

  const product = await productService.findProduct({ id: productId });

  if (!product) {
    res.status(404);
    throw new Error(`No product with the id of ${productId}`);
  }

  const shop = await getShopOrThrow(product.shopId);
  verifyShopOwnership(shop, user.id, user.role, "delete products");

  // CHECK if product exists in orders
  const hasOrders = await productService.hasProductOrders(productId);

  if (hasOrders) {
    res.status(400);
    throw new Error(
      "This product cannot be deleted because it exists in orders. You can archive it instead.",
    );
  }

  //  Delete images from Cloudinary
  if (product.productImages?.length > 0) {
    for (const image of product.productImages) {
      if (image.cloudinaryPublicId) {
        await deleteFromCloudinary(image.cloudinaryPublicId);
      }
    }
  }

  // Delete product (cartItems auto cascade)
  await productService.deleteProduct(productId);

  successResponse(res, {}, "Product deleted successfully");
});

// desc    Update product categories
// route   PUT /api/v1/products/:id/categories
// access  Private (product owner/admin)
export const updateProductCategories = asyncHandler(async (req, res) => {
  const user = ensureUser(req.user);
  const productId = parseInt(req.params.id as string);
  const { categoryIds } = req.body;

  if (!categoryIds) {
    res.status(400);
    throw new Error("categoryIds must be an array");
  }

  // Validate all category IDs exist
  for (const categoryId of categoryIds) {
    const category = await categoryService.findCategory({ id: categoryId });
    if (!category) {
      res.status(404);
      throw new Error(`Category with ID ${categoryId} not found`);
    }
  }

  const product = await productService.findProduct({ id: productId });

  if (!product) {
    res.status(404);
    throw new Error(`No product with the id of ${productId}`);
  }

  const shop = await getShopOrThrow(product.shopId);
  verifyShopOwnership(shop, user.id, user.role, "update product categories");

  // Remove existing categories
  await categoryService.removeCategoriesFromProduct(productId);

  // Add new categories
  await categoryService.addCategoriesToProduct(productId, categoryIds);

  const updatedProduct = await productService.findProduct(
    { id: productId },
    PRODUCT_FULL,
  );

  successResponse(
    res,
    updatedProduct,
    `Product categories updated successfully`,
  );
});
