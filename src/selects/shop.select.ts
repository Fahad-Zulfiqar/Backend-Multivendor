import { Prisma } from "@prisma/client";

export const SHOP_MINIMAL = Prisma.validator<Prisma.ShopSelect>()({
  id: true,
  name: true,
});

export const SHOP_BASIC = Prisma.validator<Prisma.ShopSelect>()({
  id: true,
  name: true,
  address: true,
  shopImage: true,
  cloudinaryPublicId: true,
  userId: true,
});

export const SHOP_FULL = Prisma.validator<Prisma.ShopSelect>()({
  id: true,
  name: true,
  address: true,
  shopImage: true,
  cloudinaryPublicId: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  },
});
