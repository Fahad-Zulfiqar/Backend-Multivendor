import { hash, compare } from "bcrypt";
import {
  LoginSchema,
  SignUpSchema,
  UpdateProfileSchema,
  UpdateProfilePasswordSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
} from "../utils/validation.js";
import jwt from "jsonwebtoken";
import {
  generateAccessToken,
  generateRefreshToken,
  generateResetToken,
  hashResetToken,
} from "../utils/token.js";
import { sendTokenResponse } from "../utils/sendTokenResponse.js";
import * as userService from "../services/user.service.js";
import { successResponse } from "../utils/responseHandler.js";
import { sendEmail } from "../utils/sendMail.js";
import asyncHandler from "../middleware/async.js";
import { prisma } from "../prisma/client.js";

const { USER_WITH_REFRESH } = userService.selectConfigs;

// Login user
export const login = asyncHandler(async (req, res) => {
  const { email, password } = LoginSchema.parse(req.body);

  const user = await userService.findUserByEmail(email);
  if (!user) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  const isPasswordValid = await compare(password, user.password);
  if (!isPasswordValid) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  await userService.updateUserRecord(user.id, {
    refreshToken: hashResetToken(refreshToken),
  });

  sendTokenResponse(user, 200, res, accessToken, refreshToken);
});

// Sign up user
export const signUp = asyncHandler(async (req, res) => {
  const { name, email, password, role } = SignUpSchema.parse(req.body);
  const userExists = await userService.findUserByEmail(email);
  if (userExists) {
    res.status(409);
    throw new Error("Email already registered");
  }

  const hashedPassword = await hash(password, 10);
  const user = await userService.createUserRecord({
    name,
    email,
    password: hashedPassword,
    role,
  });

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  await userService.updateUserRecord(user.id, {
    refreshToken: hashResetToken(refreshToken),
  });
  sendTokenResponse(user, 201, res, accessToken, refreshToken);
});

// Get current logged-in user
export const getMe = asyncHandler(async (req, res) => {
  if (!req.userId) {
    res.status(401);
    throw new Error("Not authorized");
  }

  const user = await userService.findUser({ id: req.userId });
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  successResponse(res, user);
});

// Update user profile
export const updateProfile = asyncHandler(async (req, res) => {
  if (!req.userId) {
    res.status(401);
    throw new Error("Not authorized");
  }
  const { name, email } = UpdateProfileSchema.parse(req.body);

  if (email) {
    const emailExists = await userService.findUserByEmail(email);
    if (emailExists) {
      res.status(409);
      throw new Error("Email already in use");
    }
  }

  const user = await userService.updateUserRecord(req.userId, { name, email });

  successResponse(res, user, "Profile updated successfully");
});

// Update user password
export const updateProfilePassword = asyncHandler(async (req, res) => {
  if (!req.userId) {
    res.status(401);
    throw new Error("Not authorized");
  }
  const { currentPassword, newPassword } = UpdateProfilePasswordSchema.parse(
    req.body,
  );

  const user = await userService.findUser(
    { id: req.userId },
    {
      id: true,
      password: true,
    },
  );

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const isPasswordValid = await compare(currentPassword, user.password);
  if (!isPasswordValid) {
    res.status(401);
    throw new Error("Current password is incorrect");
  }

  const hashedPassword = await hash(newPassword, 10);
  const updatedUser = await userService.updateUserRecord(req.userId, {
    password: hashedPassword,
  });

  const accessToken = generateAccessToken(updatedUser.id);
  sendTokenResponse(updatedUser, 200, res, accessToken);
});

// Forgot password
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = ForgotPasswordSchema.parse(req.body);

  const user = await userService.findUserByEmail(email);
  if (!user) {
    res.status(404);
    throw new Error("No user with that email");
  }

  const { token, hashedToken, expiresIn } = generateResetToken();

  await userService.updateUserRecord(user.id, {
    resetPasswordToken: hashedToken,
    resetPasswordExpire: expiresIn,
  });

  // const resetUrl = `${req.protocol}://${req.get("host")}/api/auth/reset-password/${token}`;
  const getChangePasswordToken = `${token}`;
  const message = `Password reset token: ${getChangePasswordToken}`;

  sendEmail({
    email: user.email,
    subject: "Password Reset Token",
    message,
  }).catch((error) => {
    console.error("Email send failed:", error);
  });

  successResponse(res, { email: user.email }, "Email sent successfully");
});

// Reset password
export const resetPassword = asyncHandler(async (req, res) => {
  const { password } = ResetPasswordSchema.parse(req.body);
  const resetToken = req.params.resettoken as string;

  if (!resetToken) {
    res.status(400);
    throw new Error("Invalid reset token");
  }

  const hashedToken = hashResetToken(resetToken);
  const user = await userService.findUserByResetToken(hashedToken);

  if (!user) {
    res.status(400);
    throw new Error("Invalid or expired reset token");
  }

  const hashedPassword = await hash(password, 10);
  const updatedUser = await userService.updateUserRecord(user.id, {
    password: hashedPassword,
    resetPasswordToken: null,
    resetPasswordExpire: null,
  });

  const accessToken = generateAccessToken(updatedUser.id);
  sendTokenResponse(updatedUser, 200, res, accessToken);
});

// Refresh token
export const refreshToken = asyncHandler(async (req, res) => {
  const incomingToken = req.body?.refreshToken;

  if (!incomingToken) {
    res.status(400);
    throw new Error("Refresh token is required");
  }

  const decoded = jwt.verify(
    incomingToken,
    process.env.JWT_REFRESH_SECRET as string,
  ) as { userId: number };

  if (!decoded?.userId) {
    res.status(401);
    throw new Error("Invalid refresh token");
  }

  const user = await userService.findUser(
    { id: decoded.userId },
    USER_WITH_REFRESH,
  );

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  // Compare hashed tokens
  const hashedIncoming = hashResetToken(incomingToken);
  if (hashedIncoming !== user.refreshToken) {
    throw new Error("Refresh token reuse detected 🚨");
  }

  // rotate tokens
  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  await userService.updateUserRecord(user.id, {
    refreshToken: hashResetToken(refreshToken),
  });

  sendTokenResponse(user, 200, res, accessToken, refreshToken);
});


