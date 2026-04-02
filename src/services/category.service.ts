import { Prisma } from "@prisma/client";
import { prisma } from "../prisma/client.js";
import { CATEGORY_BASIC, CATEGORY_WITH_PRODUCTS } from "../selects/index.js";

// Check if category exists by name
export const categoryExists = (categoryName: string) => {
  return prisma.category.findUnique({
    where: { categoryName: categoryName.trim() },
  });
};

//  Find single category
export const findCategory = (where: Prisma.CategoryWhereUniqueInput) => {
  return prisma.category.findUnique({
    where,
    select: CATEGORY_WITH_PRODUCTS,
  });
};

//  Find multiple categories
export const findCategories = async (where?: Prisma.CategoryWhereInput) => {
  return await prisma.category.findMany({
    where,
    select: CATEGORY_BASIC,
    orderBy: { categoryName: "asc" },
  });
};

//  Create category
export const createCategory = (data: Prisma.CategoryCreateInput) => {
  return prisma.category.create({
    data,
    select: CATEGORY_BASIC,
  });
};

//  Update category
export const updateCategory = (
  id: number,
  data: Prisma.CategoryUpdateInput,
) => {
  return prisma.category.update({
    where: { id },
    data,
    select: CATEGORY_WITH_PRODUCTS,
  });
};

//  Delete category
export const deleteCategory = (id: number) => {
  return prisma.category.delete({
    where: { id },
  });
};

//  Add categories to product
export const addCategoriesToProduct = (
  productId: number,
  categoryIds: number[],
) => {
  return prisma.product.update({
    where: { id: productId },
    data: {
      categories: {
        connect: categoryIds.map((id) => ({ id })), //[{id:1},{id:2},{id:3}]
      },
    },
    select: {
      id: true,
      categories: {
        select: {
          id: true,
          categoryName: true,
        },
      },
    },
  });
};

//  Remove all categories from product
export const removeCategoriesFromProduct = async (productId: number) => {
  return await prisma.product.update({
    where: { id: productId },
    data: {
      categories: {
        set: [],
      },
    },
  });
};

export const selectConfigs = {
  CATEGORY_WITH_PRODUCTS,
  CATEGORY_BASIC,
};
