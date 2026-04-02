import { Prisma } from "@prisma/client";

export const CART_BASIC = Prisma.validator<Prisma.CartSelect>()({
  id: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
  cartItems: {
    select: {
      id: true,
      quantity: true,
      productId: true,
      product: {
        select: {
          id: true,
          productName: true,
          originalPrice: true,
          salePrice: true,
          productImages: {
            select: {
              productImage: true,
            },
          },
        },
      },
    },
  },
});

export const CART_FULL = Prisma.validator<Prisma.CartSelect>()({
  id: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
  cartItems: {
    select: {
      id: true,
      quantity: true,
      productId: true,
      product: {
        select: {
          id: true,
          productName: true,
          originalPrice: true,
          salePrice: true,
          productImages: {
            select: {
              productImage: true,
            },
          },
        },
      },
    },
  },
});
