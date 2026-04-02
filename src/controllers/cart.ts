import asyncHandler from "../middleware/async.js";
import { successResponse } from "../utils/responseHandler.js";
import * as cartService from "../services/cart.service.js";
import { totalcost } from "../utils/helpers.js";

export const getCart = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const cart = await cartService.getCart(userId);
  if (!cart) {
    return successResponse(res, { items: [], total: 0 }, "Cart is empty");
  }
  // Calculate total
  const total = totalcost(cart);
  successResponse(res, { ...cart, total }, "Cart retrieved successfully");
});

export const addProductToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const userId = req.user.id;

  if (!productId) {
    res.status(400);
    throw new Error("Product ID is required");
  }

  const result = await cartService.addProductToCart(
    userId,
    productId,
    quantity,
  );

  successResponse(res, result, "Product added to cart successfully");
});

// Update product quantity in cart
export const updateProductQuantity = asyncHandler(async (req, res) => {
  const productId = parseInt(req.params.productId as string);
  const userId = req.user.id;

  const quantity = parseInt(req.body.quantity);
  if (quantity < 1) {
    res.status(400);
    throw new Error("Quantity must be at least 1");
  }
  const result = await cartService.updateProductQuantity(
    userId,
    productId,
    quantity,
  );
  successResponse(res, result, "Quantity updated successfully");
});

// Remove product from cart
export const removeProductFromCart = asyncHandler(async (req, res) => {
  const productId = parseInt(req.params.productId as string);
  const userId = req.user.id;

  await cartService.removeProductFromCart(userId, productId);

  successResponse(res, null, "Product removed from cart");
});

// Clear cart
export const clearCart = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const result = await cartService.clearCart(userId);
  successResponse(res, null, result.message);
});
