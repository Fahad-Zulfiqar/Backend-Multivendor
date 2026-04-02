import { prisma } from "../prisma/client.js";
import { Shop } from "../types/express.js";
import { uploadOnCloudinary } from "./cloudinary.js";
import * as productService from "../services/product.service.js";
import fs from "node:fs";

type CartForTotal = {
  cartItems: {
    quantity: number;
    product: {
      salePrice: number | null;
      originalPrice: number;
    };
  }[];
};

// Helper function to get shop and ensure it exists
export const getShopOrThrow = async (shopId: number) => {
  const shop = await prisma.shop.findUnique({
    where: { id: shopId },
  });

  if (!shop) {
    throw new Error(`No shop with the id of ${shopId}`);
  }

  return shop;
};

// Helper function to verify shop ownership
export const verifyShopOwnership = (
  // shop:Awaited<ReturnType<typeof getShopOrThrow>>,
  shop: Shop,
  userId: number,
  userRole: string,
  action: string = "perform this action",
) => {
  if (shop.userId !== userId && userRole !== "vendor") {
    throw new Error(
      `User ${userId} is not authorized to ${action} on shop ${shop.id}`,
    );
  }
};

// Helper function to ensure user is authenticated
export const ensureUser = (user: any) => {
  if (!user) {
    throw new Error("User not authenticated");
  }
  return user;
};

// Helper function to upload images to Cloudinary and save to DB
export const processAndSaveImages = async (files: any[], productId: number) => {
  if (!files || files.length === 0) {
    throw new Error("Please upload at least one image");
  }

  const filesArray = Array.isArray(files) ? files : [files];
  const uploadedImages = [];

  //  Upload one by one instead of parallel
  for (const file of filesArray) {
    try {
      const image = await uploadOnCloudinary(file.path);
      if (image) {
        uploadedImages.push(image);
      }
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
    } catch (error) {
      console.error(`Failed to upload ${file.path}:`, error);
      // Continue with other files
    }
  }

  if (uploadedImages.length === 0) {
    throw new Error("Failed to upload any images to Cloudinary");
  }

  const savedImages = await Promise.all(
    uploadedImages.map((image) =>
      productService.createProductImage({
        productImage: image.secure_url,
        cloudinaryPublicId: image.public_id,
        productId,
      }),
    ),
  );

  return savedImages;
};

// getting totalcost
export const totalcost = (cart: CartForTotal) =>
  cart.cartItems.reduce(
    (sum, item) => sum + item.product.salePrice! * item.quantity,
    0,
  );

export const parseCategoryIds = (input: any): number[] => {
  try {
    const arr = typeof input === "string" ? JSON.parse(input) : input;
    return (Array.isArray(arr) ? arr : [arr])
      .map((id) => parseInt(id))
      .filter((id) => !isNaN(id));
  } catch {
    // If JSON fails, try comma-separated
    if (typeof input === "string") {
      return input
        .split(",")
        .map((id) => parseInt(id.trim()))
        .filter((id) => !isNaN(id));
    }
    return [];
  }
};

export const validateAndReduceStock = async (cartItems: any) => {
  for (const item of cartItems) {
    const product = await prisma.product.findUnique({
      where: { id: item.productId },
      select: { countInStock: true, productName: true },
    });

    if (!product) {
      throw new Error(`Product ${item.productId} not found`);
    }

    if (product.countInStock < item.quantity) {
      throw new Error(
        `Insufficient stock for "${product.productName}". Available: ${product.countInStock}, Requested: ${item.quantity}`,
      );
    }

    await prisma.product.update({
      where: { id: item.productId },
      data: { countInStock: { decrement: item.quantity } },
    });
  }
};

// Helper: Restore stock
export const restoreStock = async (orderItems: any[]) => {
  for (const item of orderItems) {
    await prisma.product.update({
      where: { id: item.productId },
      data: { countInStock: { increment: item.quantity } },
    });
  }
};
