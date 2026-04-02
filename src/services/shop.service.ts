import { prisma } from "../prisma/client.js";
import { Prisma } from "@prisma/client";
import { SHOP_FULL, SHOP_BASIC, SHOP_MINIMAL } from "../selects/index.js";

// Single generic find method
export const findShop = (
  where: Prisma.ShopWhereUniqueInput,
) => {
  return prisma.shop.findUnique({
    where,
    select:SHOP_FULL,
  });
};

// Create shop
export const createShop = (data: Prisma.ShopCreateInput) => {
  return prisma.shop.create({
    data,
    select: SHOP_FULL,
  });
};

// Update shop
export const updateShop = (shopId: number, data: Prisma.ShopUpdateInput) => {
  return prisma.shop.update({
    where: { id: shopId },
    data,
    select: SHOP_FULL,
  });
};

// Get shop image
export const getShopImage = async (id: number) => {
  return await prisma.shop.findUnique({
    where: { id },
    select: {
      id: true,
      shopImage: true,
      cloudinaryPublicId: true,
      userId: true,
    },
  });
};

// Delete shop
export const deleteShop = (id: number) => {
  return prisma.shop.delete({
    where: { id },
  });
};

export const clearShopImage = (id: number) => {
  return prisma.shop.update({
    where: { id },
    data: {
      shopImage: null,
      cloudinaryPublicId: null,
    },
    select: SHOP_FULL,
  });
};

// Export select configs
export const selectConfigs = {
  SHOP_FULL,
  SHOP_BASIC,
  SHOP_MINIMAL,
};
