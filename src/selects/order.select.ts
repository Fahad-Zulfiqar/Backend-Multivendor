import { Prisma } from "@prisma/client";

export const ORDER_BASIC = Prisma.validator<Prisma.OrderSelect>()({
  id: true,
  userId: true,
  totalPrice: true,
  totalItems: true,
  orderStatus: true,
  shippingAddress: true,
  shippingPhone: true,
  createdAt: true,
  updatedAt: true,
});

export const ORDER_FULL = Prisma.validator<Prisma.OrderSelect>()({
  ...ORDER_BASIC,
  orderItems: {
    select: {
      id: true,
      quantity: true,
      priceAtPurchase: true,
      productId:true,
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
  user: {
    select: {
      id: true,
      name: true,
      email: true,
    },
  },
});
