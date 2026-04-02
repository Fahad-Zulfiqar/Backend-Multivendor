import { prisma } from "../prisma/client.js";
import type { Request, Response, NextFunction } from "express";

const advancedResults =
  (modelName: string, include?: any, baseWhere: any = {}) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // copy req.query object
      const reqQuery = { ...req.query };
      // endpoind?select=productName,description&sort=-price&page=2&limit=10
      const removeFields = ["select", "sort", "page", "limit"]; // {select:name,description, sort:-price, page:2,limit:10}
      removeFields.forEach((param) => delete reqQuery[param]); // {}
      // endpoind

      const pageSize = parseInt(req.query.limit as string) || 10; // current visible documents
      const page = parseInt(req.query.page as string) || 1; // current page number
      const skip = pageSize * (page - 1); // page 1 -> skip 0

      //prisma methods .findUnique,.findMany...etc
      //.findMany({
      // filter query
      // where: {id:shopId}
      // select specific fields
      // select: {name:true,description:true} OR include:{shop:true}
      // sort by field name
      // orderBy: {name: "desc"}
      // pagination query
      // skip: 0,
      // take: 10
      //})
      let whereClause: any = { ...baseWhere };

      const { shopId } = req.params;
      if (shopId) {
        whereClause.shopId = parseInt(shopId as string);
      }

      for (const [key, value] of Object.entries(reqQuery)) {
        // {price: {gte: 100}}
        // price-> key
        // gte:100 -> value
        if (typeof value === "string" && value.includes(":")) {
          // operator-> gte
          // operand-> 100
          const [operator, operand] = value.split(":");

          let parsedValue: any = isNaN(Number(operand)) // parseInt(operand) -> number, Number(operand) -> number, +operand
            ? operand
            : Number(operand);

          // price=in:1,2,3 -> [1,2,3]
          if (operator === "in") {
            parsedValue = operand
              .split(",")
              .map((v) => (isNaN(Number(v)) ? v : Number(v)));
          }

          // where: {price:{gte:100}}
          whereClause[key] = { [operator]: parsedValue };
        } else {
          // where:{brand:apple}
          whereClause[key] = isNaN(Number(value)) ? value : Number(value);
        }
      }

      const count = await (prisma as any)[modelName].count({
        where: whereClause,
      });

      let selectClause: any = undefined;

      // endpoind?select=productName
      // shop: select:{ name: true, description: true }
      if (req.query.select) {
        selectClause = {};
        (req.query.select as string).split(",").forEach((field) => {
          selectClause[field.trim()] = true;
        });

        // Merge include into select **Prisma doesn't allow both**
        // { include: { shop: true }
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

      // orderBy: {name:"asc"}
      let orderBy: any = { createdAt: "desc" };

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
      // await prisma.product.findMany()
      const results = await (prisma as any)[modelName].findMany({
        where: whereClause,
        orderBy,
        skip,
        take: pageSize,
        ...(selectClause
          ? { select: selectClause }
          : include
            ? { include }
            : {}), // include related models (e.g., { include: { shop: true } })
      });

      (res as any).advancedResults = {
        success: true,
        count: results.length,
        page,
        pages: Math.ceil(count / pageSize),
        total: count,
        data: results,
      };

      next();
    } catch (error) {
      res.status(500);
      throw new Error(
        `Advanced Results Error: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  };

export default advancedResults;
