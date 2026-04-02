import { Prisma } from "@prisma/client";
import { prisma } from "../prisma/client.js";
import { PRODUCT_FULL, PRODUCT_BASIC } from "../selects/index.js";

// Find single product
export const findProduct = (
  where: Prisma.ProductWhereUniqueInput,
  select: Prisma.ProductSelect = PRODUCT_FULL,
) => {
  return prisma.product.findUnique({
    where,
    select,
  });
};

// Find many products
export const findProducts = (
  where: Prisma.ProductWhereInput,
  select: Prisma.ProductSelect = PRODUCT_FULL,
  skip?: number,
  take?: number,
) => {
  return prisma.product.findMany({
    where,
    select,
    skip,
    take,
  });
};

// Count products
export const countProducts = (where: Prisma.ProductWhereInput) => {
  return prisma.product.count({ where });
};

// Create product
export const createProduct = (data: Prisma.ProductCreateInput) => {
  return prisma.product.create({
    data,
    select: PRODUCT_FULL,
  });
};

export const createProductImage = (data: any) => {
  return prisma.productImage.create({
    data,
  });
};

export const getProductImage = async (imageId: number, productId?: number) => {
  const image = await prisma.productImage.findUnique({
    where: { id: imageId },
  });

  if (image && image.productId !== productId) {
    return null;
  }

  return image;
};

export const deleteProductImage = (imageId: number) => {
  return prisma.productImage.delete({
    where: { id: imageId },
  });
};

// Update product
export const updateProduct = (id: number, data: Prisma.ProductUpdateInput) => {
  return prisma.product.update({
    where: { id },
    data,
    select: PRODUCT_FULL,
  });
};

export const hasProductOrders = async (productId: number) => {
  const order = await prisma.orderItem.findFirst({
    where: { productId },
    select: { id: true },
  });

  return !!order;
};

// Delete product
export const deleteProduct = (id: number) => {
  return prisma.product.delete({
    where: { id },
  });
};

export const selectConfigs = {
  PRODUCT_FULL,
  PRODUCT_BASIC,
};
