import jwt, { SignOptions } from "jsonwebtoken";
import crypto from "crypto";

export const generateAccessToken = (userId: number): string => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET as string,
    {
      expiresIn: 24 * 60 * 60 * 1000,
    } as SignOptions,
  );
};

export const generateRefreshToken = (userId: number): string => {
  return jwt.sign(
    { userId },
    process.env.JWT_REFRESH_SECRET as string,
    {
      expiresIn: 24 * 60 * 60 * 1000,
    } as SignOptions,
  );
};

export const verifyAccessToken = (token: string): { userId: number } | null => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET as string) as {
      userId: number;
    };
  } catch {
    return null;
  }
};

export const verifyRefreshToken = (
  token: string,
): { userId: number } | null => {
  try {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET as string) as {
      userId: number;
    };
  } catch {
    return null;
  }
};

export const generateResetToken = (): {
  token: string;
  hashedToken: string;
  expiresIn: Date;
} => {
  const resetToken = crypto.randomBytes(20).toString("hex");
  const hashedToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");
  const expiresIn = new Date(Date.now() + 5 * 60 * 1000);

  return { token: resetToken, hashedToken, expiresIn };
};

export const hashResetToken = (token: string): string => {
  return crypto.createHash("sha256").update(token).digest("hex");
};
