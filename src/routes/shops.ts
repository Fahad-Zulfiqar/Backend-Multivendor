import express from "express";
import { authorize, protect } from "../middleware/auth.js";
import {
  createShop,
  deleteShopImage,
  getShop,
  updateShop,
  uploadShopImage,
  deleteShop,
} from "../controllers/shops.js";
import productRoutes from "./products.js";
import upload from "../middleware/multer.js";

const shopRoutes = express.Router();

shopRoutes.use("/:shopId/products", productRoutes);

//protected routes
shopRoutes.use(protect);
shopRoutes.route("/:id").get(getShop);
shopRoutes.route("/").post(upload.single("shopImage"), createShop);
shopRoutes.route("/:id").put(updateShop).delete(authorize("admin"), deleteShop);
shopRoutes
  .route("/:id/image")
  .put(upload.single("shopImage"), uploadShopImage)
  .delete(deleteShopImage);

export default shopRoutes;
