import asyncHandler from "../middleware/async.js";
import { successResponse } from "../utils/responseHandler.js";
import { prisma } from "../prisma/client.js";
import { ORDER_FULL } from "../selects/order.select.js";

export const getDashboardStats = asyncHandler(async (req, res) => {
  const { id: userId, role: userRole } = req.user;

  // Admin
  if (userRole === "admin") {
    const [totalUsers, totalProducts, totalOrders, completedOrders] =
      await Promise.all([
        // Total ALL registered users without role filter
        prisma.user.count(),
        // Total products
        prisma.product.count(),
        // Total orders
        prisma.order.count(),
        // Completed orders
        prisma.order.count({
          where: { orderStatus: "completed" },
        }),
      ]);

    const pendingOrders = totalOrders - completedOrders;

    return successResponse(
      res,
      {
        users: {
          total: totalUsers,
          active: totalUsers,
          inactive: 0,
        },
        products: {
          total: totalProducts,
        },
        orders: {
          total: totalOrders,
          pending: pendingOrders,
          completed: completedOrders,
        },
      },
      "Admin dashboard statistics retrieved successfully",
    );
  }

  // Vendor
  if (userRole === "vendor") {
    const shop = await prisma.shop.findUnique({
      where: { userId },
      select: { id: true },
    });

    const [totalProducts, totalOrders, customerData] = await Promise.all([
      prisma.product.count({
        where: { shopId: shop!.id },
      }),
      prisma.order.count({
        where: {
          orderItems: {
            some: { product: { shopId: shop!.id } },
          },
        },
      }),
      prisma.order.findMany({
        where: {
          orderItems: {
            some: { product: { shopId: shop!.id } },
          },
        },
        select: { userId: true },
        distinct: ["userId"],
      }),
    ]);

    return successResponse(
      res,
      {
        totalCustomers: customerData.length,
        totalOrders,
        totalProducts,
      },
      "Vendor dashboard statistics retrieved successfully",
    );
  }
});

// vendor/admin revenue
export const getVendorRevenue = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { type = "weekly" } = req.query;

  const shop = await prisma.shop.findUnique({
    where: { userId },
    select: { id: true },
  });

  const orders = await prisma.order.findMany({
    where: {
      orderStatus: "completed",
      orderItems: {
        some: { product: { shopId: shop!.id } },
      },
    },
    include: {
      orderItems: {
        include: { product: true },
      },
    },
  });

  const revenueMap: Record<string, number> = {};

  orders.forEach((order) => {
    const date = new Date(order.createdAt);
    let key = "";

    if (type === "monthly") {
      key = date.toLocaleString("default", { month: "short", year: "numeric" }); // Jan 5, 2024 → "Jan"
    } else {
      const week = Math.ceil(date.getDate() / 7); // Jan 5 (5th day) → ceil(5/7) = 1 → "Week 1"
      key = `Week ${week}`; // Jan 22 → ceil(22/7) = 4 → "Week 4"
    }

    let revenue = 0;

    order.orderItems.forEach((item) => {
      if (item.product.shopId === shop!.id) {
        revenue += item.priceAtPurchase * item.quantity;
      }
    });

    revenueMap[key] = (revenueMap[key] || 0) + revenue;
  });

  //  Sorted Output
  const sortedKeys = Object.keys(revenueMap).sort();

  return successResponse(
    res,
    {
      labels: sortedKeys,
      series: sortedKeys.map((key) => revenueMap[key]),
    },
    "Vendor revenue fetched successfully",
  );
});

// Categories vendor/admin Sales
export const getCategorySales = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const shop = await prisma.shop.findUnique({
    where: { userId },
    select: { id: true },
  });

  const orderItems = await prisma.orderItem.findMany({
    where: {
      product: { shopId: shop!.id },
      order: { orderStatus: "completed" },
    },
    include: {
      product: {
        include: { categories: true },
      },
    },
  });

  const categoryMap: Record<string, number> = {};

  orderItems.forEach((item) => {
    item.product.categories.forEach((cat) => {
      categoryMap[cat.categoryName] =
        (categoryMap[cat.categoryName] || 0) + item.quantity;
    });
  });

  const labels = Object.keys(categoryMap);

  return successResponse(
    res,
    {
      labels,
      series: labels.map((key) => categoryMap[key]),
    },
    "Category sales fetched successfully",
  );
});

// Get all Admindashboard Stats
export const getAdminDashboardStats = asyncHandler(async (req, res) => {
  const orderItems = await prisma.orderItem.findMany({
    where: {
      order: { orderStatus: "completed" },
    },
    include: {
      order: true,
      product: {
        include: { categories: true },
      },
    },
  });

  let totalRevenue = 0;

  const categoryMap: Record<string, number> = {};
  const monthlyRevenueMap: Record<string, number> = {};
  const weeklyRevenueMap: Record<string, number> = {};

  orderItems.forEach((item) => {
    const revenue = item.product.originalPrice * item.quantity;
    totalRevenue += revenue;

    const date = new Date(item.order.createdAt);

    // CATEGORY SALES
    item.product.categories.forEach((cat) => {
      categoryMap[cat.categoryName] =
        (categoryMap[cat.categoryName] || 0) + item.quantity;
    });

    // MONTHLY REVENUE
    const monthKey = date.toLocaleString("default", {
      month: "short",
      year: "numeric",
    }); // e.g. "Jan 2026"

    monthlyRevenueMap[monthKey] = (monthlyRevenueMap[monthKey] || 0) + revenue;

    //  Weekly Revenue

    // const weekStart = new Date(date);
    // weekStart.setDate(date.getDate() - date.getDay()); // start of week (Sun)

    // const weekKey = weekStart.toISOString().split("T")[0]; // e.g. "2026-04-01"
    const weekKey = `Week ${Math.ceil(date.getDate() / 7)}`;

    weeklyRevenueMap[weekKey] = (weeklyRevenueMap[weekKey] || 0) + revenue;
  });

  const categoryLabels = Object.keys(categoryMap);
  const monthlyLabels = Object.keys(monthlyRevenueMap);
  const weeklyLabels = Object.keys(weeklyRevenueMap);

  return successResponse(
    res,
    {
      totalRevenue,

      categorySales: {
        labels: categoryLabels,
        series: categoryLabels.map((key) => categoryMap[key]),
      },

      monthlyRevenue: {
        labels: monthlyLabels,
        series: monthlyLabels.map((key) => monthlyRevenueMap[key]),
      },

      weeklyRevenue: {
        labels: weeklyLabels,
        series: weeklyLabels.map((key) => weeklyRevenueMap[key]),
      },
    },
    "Admin dashboard stats fetched successfully",
  );
});

// Get all vendors
export const getVendors = asyncHandler(async (_req, res) => {
  const vendors = await prisma.user.findMany({
    where: { role: "vendor" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  return successResponse(res, vendors, "All vendors retrieved successfully");
});

// Get all users
export const getUsers = asyncHandler(async (_req, res) => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  return successResponse(res, users, "All users retrieved successfully");
});

// Get all orders
export const getAllOrders = asyncHandler(async (_req, res) => {
  const orders = await prisma.order.findMany({
    select: ORDER_FULL,
  });

  return successResponse(res, orders, "All orders retrieved successfully");
});
