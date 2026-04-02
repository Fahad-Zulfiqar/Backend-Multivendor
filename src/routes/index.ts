import { Router } from "express";
import authRoutes from "./auth.js";
import shopRoutes from "./shops.js";
import productRoutes from "./products.js";
import cartRoutes from "./cart.js";
import orderRoutes from "./orders.js";
import categoriesRoutes from "./categories.js";
import dashboardRoutes from "./dashboard.js";

const rootRouter: Router = Router();

rootRouter.use("/auth", authRoutes);
rootRouter.use("/shops", shopRoutes);
rootRouter.use("/products", productRoutes);
rootRouter.use("/categories", categoriesRoutes);
rootRouter.use("/carts", cartRoutes);
rootRouter.use("/orders", orderRoutes);
rootRouter.use("/dashboard", dashboardRoutes);

export default rootRouter;
