import { prisma } from "../prisma/client.js";
import type { Request, Response, NextFunction } from "express";

const categoryAdvancedResults =
  (modelName: string, include?: any) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const categoryId = parseInt(req.params.id as string);

      if (!categoryId) {
        res.status(400);
        throw new Error("Category ID must be a valid number");
      }

      // Verify category exists
      const category = await prisma.category.findUnique({
        where: { id: categoryId },
      });

      if (!category) {
        res.status(404);
        throw new Error("Category not found");
      }

      const reqQuery = { ...req.query };
      const removeFields = ["select", "sort", "page", "limit"];
      removeFields.forEach((param) => delete reqQuery[param]);

      const pageSize = parseInt(req.query.limit as string) || 15;
      const page = parseInt(req.query.page as string) || 1;
      const skip = pageSize * (page - 1);

      // Build where clause with category filter
      let whereClause: any = {
        categories: {
          some: {
            id: categoryId,
          },
        },
      };

      // Add additional filters from query params
      for (const [key, value] of Object.entries(reqQuery)) {
        if (typeof value === "string" && value.includes(":")) {
          const [operator, operand] = value.split(":");
          let parsedValue: any = isNaN(Number(operand))
            ? operand
            : Number(operand);

          if (operator === "in") {
            parsedValue = operand
              .split(",")
              .map((v) => (isNaN(Number(v)) ? v : Number(v)));
          }

          whereClause[key] = { [operator]: parsedValue };
        } else {
          whereClause[key] = isNaN(Number(value)) ? value : Number(value);
        }
      }

      const count = await prisma.product.count({
        where: whereClause,
      });

      let selectClause: any = undefined;

      if (req.query.select) {
        selectClause = {};
        (req.query.select as string).split(",").forEach((field) => {
          selectClause[field.trim()] = true;
        });

        if (include) {
          for (const [key, value] of Object.entries(include)) {
            if (value === true) {
              selectClause[key] = true;
            } else {
              selectClause[key] = value;
            }
          }
        }
      }

      let orderBy: any = { productsSold: "desc" };

      if (req.query.sort) {
        orderBy = {};
        (req.query.sort as string).split(",").forEach((field) => {
          if (field.startsWith("-")) {
            orderBy[field.substring(1)] = "desc";
          } else {
            orderBy[field] = "asc";
          }
        });
      }

      const results = await prisma.product.findMany({
        where: whereClause,
        orderBy,
        skip,
        take: pageSize,
        ...(selectClause
          ? { select: selectClause }
          : include
            ? { include }
            : {}),
      });

      (res as any).advancedResults = {
        success: true,
        count: results.length,
        page,
        pages: Math.ceil(count / pageSize),
        total: count,
        data: results,
        categoryId: category.id,
        categoryName: category.categoryName,
      };

      next();
    } catch (error) {
      res.status(500);
      throw new Error(
        `Category Advanced Results Error: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  };

export default categoryAdvancedResults;
