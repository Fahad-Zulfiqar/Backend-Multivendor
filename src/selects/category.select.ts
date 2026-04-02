import { Prisma } from "@prisma/client";

export const CATEGORY_BASIC = Prisma.validator<Prisma.CategorySelect>()({
  id: true,
  categoryName: true,
  createdAt: true,
});

export const CATEGORY_WITH_PRODUCTS = Prisma.validator<Prisma.CategorySelect>()(
  {
    id: true,
    categoryName: true,
    createdAt: true,
    products: {
      select: {
        id: true,
        productName: true,
        description: true,
        brand: true,
        originalPrice: true,
        salePrice: true,
        discount: true,
        rating: true,
        productsSold: true,
        productImages: {
          select: {
            productImage: true,
          },
          take: 1,
        },
      },
    },
  },
);
