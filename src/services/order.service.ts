import { OrderStatus, Prisma } from "@prisma/client";
import { prisma } from "../prisma/client.js";
import { ORDER_FULL } from "../selects/index.js";

// Create order from cart items
export const createOrder = (
  userId: number,
  cartItems: any[],
  totalPrice: number,
  totalItems: number,
  shippingData: {
    shippingAddress: string;
    shippingPhone: string;
  },
) => {
  return prisma.order.create({
    data: {
      userId,
      totalPrice,
      totalItems,
      orderStatus: "pending",
      ...shippingData,
      orderItems: {
        createMany: {
          data: cartItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            priceAtPurchase: item.product.salePrice,
          })),
        },
      },
    },
    select: ORDER_FULL,
  });
};

// Get all orders by user
export const findUserOrders = (where: {}, options = {}) => {
  return prisma.order.findMany({
    where,
    ...options,
    select: ORDER_FULL,
    orderBy: { createdAt: "desc" },
  });
};

// Get single order by ID
export const findOrder = (id: number) => {
  return prisma.order.findUnique({
    where: { id },
    select: ORDER_FULL,
  });
};

// Update order status
export const updateOrderStatus = (
  orderId: number,
  orderStatus: OrderStatus,
) => {
  return prisma.order.update({
    where: { id: orderId },
    data: { orderStatus },
    select: ORDER_FULL,
  });
};

export const selectConfigs = {
  ORDER_FULL,
};
