import asyncHandler from "../middleware/async.js";
import { successResponse } from "../utils/responseHandler.js";
import * as orderService from "../services/order.service.js";
import * as cartService from "../services/cart.service.js";
import {
  CreateOrderSchema,
  UpdateOrderStatusSchema,
} from "../utils/validation.js";
import { prisma } from "../prisma/client.js";
import { findShop } from "../services/shop.service.js";
import { restoreStock, validateAndReduceStock } from "../utils/helpers.js";

const { ORDER_FULL } = orderService.selectConfigs;

// desc    Create order from cart
// route   POST /api/v1/orders
// access  Private
export const createOrder = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  // Parse request body - includes cartItems from frontend
  const { shippingAddress, shippingPhone, cartItems } = CreateOrderSchema.parse(
    req.body,
  );

  // Validate cartItems exist
  if (!cartItems || cartItems.length === 0) {
    res.status(400);
    throw new Error("Cart is empty. Add items before placing order");
  }

  await validateAndReduceStock(cartItems);

  // Fetch product details for each item to get current prices
  const cartItemsWithDetails = await Promise.all(
    cartItems.map(async (item) => {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        select: { salePrice: true, originalPrice: true },
      });

      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }

      return {
        productId: item.productId,
        quantity: item.quantity,
        product,
      };
    }),
  );

  // Calculate totals from the items we received (not from database cart)
  const totalPrice = cartItemsWithDetails.reduce(
    (sum, item) => sum + item.product.salePrice! * item.quantity,
    0,
  );

  const totalItems = cartItemsWithDetails.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  // Create order with frontend cartItems (enhanced with product details)
  const order = await orderService.createOrder(
    userId,
    cartItemsWithDetails,
    totalPrice,
    totalItems,
    {
      shippingAddress,
      shippingPhone,
    },
  );

  // Clear user's database cart after successful order
  await cartService.clearCart(userId);

  successResponse(res, order, "Order created successfully", 201);
});

// desc    Get orders (role-based)
// route   GET /api/v1/orders
// access  Private
// GET ORDERS - Orders placed by the user
export const getOrders = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const orders = await orderService.findUserOrders({ userId });

  if (!orders || orders.length === 0) {
    return successResponse(res, [], "No orders found");
  }

  successResponse(res, orders, "Orders retrieved successfully");
});

// Orders containing vendor's products
export const getVendorOrders = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { limit } = req.query;

  const shop = await findShop({ userId });

  if (!shop) {
    return successResponse(res, [], "You don't have a shop yet");
  }

  const orders = await orderService.findUserOrders(
    {
      orderItems: {
        some: {
          product: { shopId: shop.id },
        },
      },
    },
    {
      take: limit ? parseInt(limit as string) : undefined,
    },
  );

  if (!orders || orders.length === 0) {
    return successResponse(res, [], "No orders found");
  }

  successResponse(res, orders, "Vendor orders retrieved successfully");
});

// Users who ordered vendor products
export const getVendorCustomers = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const shop = await findShop({ userId });

  if (!shop) {
    return successResponse(res, [], "No shop found");
  }

  const customers = await prisma.user.findMany({
    where: {
      orders: {
        some: {
          orderItems: {
            some: {
              product: {
                shopId: shop.id,
              },
            },
          },
        },
      },
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });

  successResponse(res, customers, "Customers fetched successfully");
});

// GET ADMIN ORDERS - Orders containing admin's products
export const getAdminOrders = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const shop = await findShop({ userId });

  if (!shop) {
    return successResponse(res, [], "You don't have a shop yet");
  }

  const orders = await orderService.findUserOrders({
    orderItems: {
      some: {
        product: { shopId: shop.id },
      },
    },
  });

  if (!orders || orders.length === 0) {
    return successResponse(res, [], "No orders found");
  }

  successResponse(res, orders, "Admin orders retrieved successfully");
});
// desc    Get single order by ID
// route   GET /api/v1/orders/:id
// access  Private
export const getOrderById = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const orderId = parseInt(req.params.id as string);

  if (!orderId) {
    res.status(400);
    throw new Error("Order ID is required");
  }

  const order = await orderService.findOrder(orderId);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  // Verify ownership : user can only see their own orders unless admin
  if (order.userId !== userId && req.user.role !== "admin") {
    res.status(403);
    throw new Error("You are not authorized to view this order");
  }

  successResponse(res, order, "Order retrieved successfully");
});

// desc    Update order status (vendor/admin only)
// route   PUT /api/v1/orders/:id/status
// access  Private (vendor/admin)
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderStatus } = UpdateOrderStatusSchema.parse(req.body);
  const orderId = parseInt(req.params.id as string);

  if (!orderId) {
    res.status(400);
    throw new Error("Order ID is required");
  }

  const order = await orderService.findOrder(orderId);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  if (orderStatus === "cancelled" && order.orderStatus === "pending") {
    await restoreStock(
      order.orderItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
    );
  }

  const updatedOrder = await orderService.updateOrderStatus(
    orderId,
    orderStatus,
  );

  successResponse(res, updatedOrder, "Order status updated successfully");
});

// desc    Cancel order
// route   PUT /api/v1/orders/:id/cancel
// access  Private
export const cancelOrder = asyncHandler(async (req, res) => {
  const orderId = parseInt(req.params.id as string);
  const userId = req.user.id;

  if (!orderId) {
    res.status(400);
    throw new Error("Order ID is required");
  }

  const order = await orderService.findOrder(orderId);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  // Verify ownership
  if (order.userId !== userId) {
    res.status(403);
    throw new Error("You are not authorized to cancel this order");
  }

  // Can only cancel pending orders
  if (order.orderStatus !== "pending") {
    res.status(400);
    throw new Error("Can only cancel pending orders");
  }

  await restoreStock(
    order.orderItems.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    })),
  );

  const cancelledOrder = await orderService.updateOrderStatus(
    orderId,
    "cancelled",
  );

  successResponse(res, cancelledOrder, "Order cancelled successfully");
});
