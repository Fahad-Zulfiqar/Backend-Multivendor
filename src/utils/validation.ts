import { z } from "zod";

export const SignUpSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z
    .string()
    .min(1, { message: "Email is required." })
    .email({ message: "Please provide a valid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
  role: z.enum(["user", "vendor", "admin"]).optional().default("user"),
});

export const LoginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required." })
    .email({ message: "Please provide a valid email address." }),
  password: z.string().min(6, { message: "Password is required." }),
});

export const UpdateProfileSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .optional(),
  email: z.string().email().optional(),
});

export const UpdateProfilePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, { message: "Current password is required." }),
  newPassword: z
    .string()
    .min(6, { message: "New password must be at least 6 characters." }),
});

export const ForgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required." })
    .email({ message: "Please provide a valid email address." }),
});

export const ResetPasswordSchema = z.object({
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
});

//  Shop Validation Schemas

export const CreateShopSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Shop name is required." })
    .min(3, { message: "Shop name must be at least 3 characters." })
    .max(50, { message: "Shop name must not exceed 50 characters." })
    .trim(),
  shopImage: z.string().optional(),
  address: z
    .string()
    .max(200, { message: "Address must not exceed 200 characters." })
    .optional()
    .or(z.literal("")),
});

export const UpdateShopSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Shop name must be at least 3 characters." })
    .max(50, { message: "Shop name must not exceed 50 characters." })
    .trim()
    .optional(),
  address: z
    .string()
    .max(200, { message: "Address must not exceed 200 characters." })
    .optional()
    .or(z.literal("")),
});

// order validation Schemas

export const CreateOrderSchema = z.object({
  shippingAddress: z.string().min(5, "Address is required"),
  shippingPhone: z.string().min(10, "Valid phone number required"),
  cartItems: z.array(
    z.object({
      productId: z.number(),
      quantity: z.number().min(1, "Quantity must be at least 1"),
    })
  ).min(1, "Cart must have at least one item"),
});

export const UpdateOrderStatusSchema = z.object({
  orderStatus: z.enum(["pending", "completed", "cancelled"]),
});

// Category Validation Schema

export const CreateCategorySchema = z.object({
  categoryName: z
    .string()
    .min(1, { message: "Category name is required." })
    .min(3, { message: "Category name must be at least 3 characters." })
    .max(100, { message: "Category name must not exceed 100 characters." })
    .trim(),
});

export const UpdateCategorySchema = z.object({
  categoryName: z
    .string()
    .min(3, { message: "Category name must be at least 3 characters." })
    .max(100, { message: "Category name must not exceed 100 characters." })
    .trim()
    .optional(),
});
