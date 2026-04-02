import { prisma } from "../prisma/client.js";
import { CART_FULL, CART_BASIC } from "../selects/index.js";

// Add product to cart
export const addProductToCart = async (
  userId: number,
  productId: number,
  quantity = 1,
) => {
  let cart = await prisma.cart.findUnique({
    where: { userId },
    select: { id: true },
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: { userId },
      select: { id: true },
    });
  }

  return prisma.cartItem.upsert({
    where: {
      cartId_productId: { cartId: cart.id, productId },
    },
    update: {
      quantity: { increment: quantity },
    },
    create: {
      cartId: cart.id,
      productId,
      quantity,
    },
  });
};

// Remove product from cart
export const removeProductFromCart = async (
  userId: number,
  productId: number,
) => {
  const cart = await prisma.cart.findUnique({
    where: { userId },
    select: { id: true },
  });

  return prisma.cartItem.delete({
    where: {
      cartId_productId: {
        cartId: cart!.id,
        productId,
      },
    },
  });
};

// Update product quantity in cart
export const updateProductQuantity = async (
  userId: number,
  productId: number,
  quantity: number,
) => {
  const cart = await prisma.cart.findUnique({
    where: { userId },
    select: { id: true },
  });

  return prisma.cartItem.update({
    where: {
      cartId_productId: {
        cartId: cart!.id,
        productId,
      },
    },
    data: { quantity },
  });
};

export const getCart = (userId: number) => {
  return prisma.cart.findUnique({
    where: { userId },
    select: CART_FULL,
  });
};

export const clearCart = async (userId: number) => {
  const cart = await prisma.cart.findUnique({
    where: { userId },
    select: { id: true },
  });

  await prisma.cartItem.deleteMany({
    where: { cartId: cart!.id },
  });

  return { success: true, message: "deleted cart" };
};

export const selectConfigs = {
  CART_FULL,
  CART_BASIC,
};
