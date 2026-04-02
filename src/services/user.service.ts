import { prisma } from "../prisma/client.js";
import { Prisma } from "@prisma/client";
import {
  USER_FULL,
  USER_BASIC,
  USER_MINIMAL,
  USER_WITH_REFRESH,
} from "../selects/index.js";

// SINGLE findUnique METHOD
// Accepts any select configuration
export const findUser = async (
  where: Prisma.UserWhereUniqueInput,
  select: Prisma.UserSelect = USER_FULL,
) => {
  return await prisma.user.findUnique({
    where,
    select,
  });
};

// SINGLE create METHOD
// Accepts any select configuration
export const createUserRecord = (data: Prisma.UserCreateInput) => {
  return prisma.user.create({
    data,
    select: USER_BASIC,
  });
};

// SINGLE update METHOD
// Accepts any select configuration and any data to update
export const updateUserRecord = async (
  userId: number,
  data: Prisma.UserUpdateInput,
) => {
  return await prisma.user.update({
    where: { id: userId },
    data,
    select: USER_FULL,
  });
};

// FIND USER BY EMAIL (for login, signup checks)
// Returns  user object including password
export const findUserByEmail = (email: string) => {
  return prisma.user.findUnique({
    where: { email },
    select: USER_BASIC,
  });
};

// FIND USER BY RESET TOKEN (for password reset)
export const findUserByResetToken = (hashedToken: string) => {
  return prisma.user.findFirst({
    where: {
      resetPasswordToken: hashedToken,
      resetPasswordExpire: {
        gt: new Date(),
      },
    },
  });
};

// EXPORT SELECT CONFIGS for reuse in controller
export const selectConfigs = {
  USER_FULL,
  USER_BASIC,
  USER_MINIMAL,
  USER_WITH_REFRESH,
};
