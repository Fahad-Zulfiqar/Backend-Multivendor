import { Prisma } from "@prisma/client";

export const PRODUCT_BASIC = Prisma.validator<Prisma.ProductSelect>()({
  id: true,
  productName: true,
  brand: true,
  originalPrice: true,
  countInStock: true,
  salePrice: true,
  rating: true,
  productImages: {
    select: {
      id: true,
      productImage: true,
      cloudinaryPublicId: true,
    },
  },
  shopId: true,
  userId: true,
  categories: {
    select: {
      id: true,
      categoryName: true,
    },
  },
});

export const PRODUCT_FULL = Prisma.validator<Prisma.ProductSelect>()({
  id: true,
  productName: true,
  description: true,
  brand: true,
  onSale: true,
  discount: true,
  originalPrice: true,
  salePrice: true,
  countInStock: true,
  productsSold: true,
  rating: true,
  shopId: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
  shop: {
    select: {
      id: true,
      name: true,
      shopImage: true,
      address: true,
    },
  },
  productImages: {
    select: {
      id: true,
      productImage: true,
      cloudinaryPublicId: true,
    },
  },
  categories: {
    select: {
      id: true,
      categoryName: true,
    },
  },
});
