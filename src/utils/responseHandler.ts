import { Response } from "express";

// Success response
export const successResponse = (
  res: Response,
  data: any,
  message: string = "Success",
  statusCode: number = 200,
) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

