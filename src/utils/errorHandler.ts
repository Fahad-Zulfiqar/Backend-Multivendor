import { Request, Response, NextFunction } from "express";
import { Prisma } from "@prisma/client";
import { ZodError } from "zod";

export const notFound = (req: Request, res: Response, next: NextFunction) => {
  console.log("notfound runner");
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

export const errorHandler = (
  err: Error | ZodError | any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;
  console.log("error runner");

  // Handle Zod validation errors
  if (err instanceof ZodError) {
    statusCode = 400;
    message = "Validation error";
    const errors = err.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));

    return res.status(statusCode).json({
      success: false,
      message,
      errors,
      stack: process.env.NODE_ENV === "production" ? null : err.stack,
    });
  }

  // Handle Prisma unique constraint error
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      statusCode = 409;
      const field = (err.meta?.target as string[])?.[0] || "field";
      message = `${field} already exists`;
    }

    // Handle Prisma record not found error
    if (err.code === "P2025") {
      statusCode = 404;
      message = "Resource not found";
    }
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

export default errorHandler;
