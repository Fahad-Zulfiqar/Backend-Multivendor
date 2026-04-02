import express from "express";
import { authorize, protect } from "../middleware/auth.js";
import {
  cancelOrder,
  createOrder,
  getOrderById,
  getOrders,
  getVendorOrders,
  getVendorCustomers,
  getAdminOrders,
  updateOrderStatus,
} from "../controllers/orders.js";

const orderRoutes = express.Router();

//protected routes
orderRoutes.use(protect);
orderRoutes.route("/").post(createOrder).get(getOrders);
orderRoutes.route("/vendor-orders").get(getVendorOrders);
orderRoutes.route("/vendor/customers").get(getVendorCustomers);
orderRoutes.route("/admin-orders").get(getAdminOrders);
orderRoutes.route("/:id").get(getOrderById);
orderRoutes.route("/:id/cancel").put(cancelOrder);
orderRoutes
  .route("/:id/status")
  .patch(authorize("vendor", "admin"), updateOrderStatus);

export default orderRoutes;
