import type { User } from "@prisma/client";

export interface AdvancedResults {
  success: boolean;
  count: number;
  page: number;
  pages: number;
  total: number;
  data: any[];
  categoryId?: number;
  categoryName?: string;
}

export interface Shop {
  name: string;
  id: number;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
  shopImage: string | null;
  address: string | null;
}

export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
}

export interface cart {
  id: number;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
  user: {
    name: string;
    id: number;
    createdAt: Date;
    updatedAt: Date;
    email: string;
    password: string;
    role: $Enums.Role;
    refreshToken: string | null;
    resetPasswordToken: string | null;
    resetPasswordExpire: Date | null;
  };
  _count: {
    user: number;
    cartItems: number;
  };
  cartItems: {
    id: number;
    createdAt: Date;
    updatedAt: Date;
    quantity: number;
    cartId: number;
    productId: number;
  }[];
}

declare global {
  namespace Express {
    interface Request {
      userId: number;
      user: {
        id: number;
        name: string;
        role: string;
      };
    }

    interface Response {
      advancedResults?: AdvancedResults;
    }
  }
}
