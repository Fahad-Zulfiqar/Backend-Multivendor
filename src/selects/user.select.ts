import { Prisma } from "@prisma/client";
import { SHOP_BASIC } from "./shop.select.js";

export const USER_MINIMAL = {
  id: true,
  email: true,
};

export const USER_BASIC = {
  id: true,
  name: true,
  email: true,
  password: true,
  role: true,
};

export const USER_FULL = {
  ...USER_BASIC,
  createdAt: true,
  updatedAt: true,
  shop: {
    select: SHOP_BASIC,
  },
};

export const USER_WITH_REFRESH = {
  ...USER_BASIC,
  refreshToken: true,
};
