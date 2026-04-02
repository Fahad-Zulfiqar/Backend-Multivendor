import { Response } from "express";
import { User } from "../types/express.js";

export const sendTokenResponse = (
  user: User,
  statusCode: number,
  res: Response,
  accessToken: string,
  refreshToken?: string,
): void => {
  res.status(statusCode).json({
    success: true,
    accessToken,
    refreshToken,
    user,
  });
};
