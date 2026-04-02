import express from "express";
import { authorize, protect } from "../middleware/auth.js";
import {
  getDashboardStats,
  getVendorRevenue,
  getCategorySales,
  getVendors,
  getUsers,
  getAllOrders,
  getAdminDashboardStats,
 
} from "../controllers/dashboard.js";

const dashboardRoutes = express.Router();

dashboardRoutes.use(protect);
dashboardRoutes.route("/stats").get(getDashboardStats);
dashboardRoutes.route("/revenue").get(getVendorRevenue);
dashboardRoutes.route("/category-sales").get(getCategorySales);
dashboardRoutes
  .route("/revenue-categories-sales")
  .get(authorize("admin"), getAdminDashboardStats);
dashboardRoutes.route("/vendors").get(authorize("admin"), getVendors);
dashboardRoutes.route("/users").get(authorize("admin"), getUsers);
dashboardRoutes.route("/orders").get(authorize("admin"), getAllOrders);

export default dashboardRoutes;
