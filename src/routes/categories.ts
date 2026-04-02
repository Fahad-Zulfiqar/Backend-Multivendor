import express from "express";
import {
  createCategory,
  getCategories,
  getProductsByCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categories.js";
import { authorize, protect } from "../middleware/auth.js";
import categoryAdvancedResults from "../middleware/categoryAdvancedResults.js";

const categoriesRoutes = express.Router();

// categoriesRoutes
//   .route("/:id/products")
//   .get( getProductsByCategory);
categoriesRoutes.route("/:id/products").get(
  categoryAdvancedResults("product", {
    shop: {
      select: {
        id: true,
        name: true,
        shopImage: true,
      },
    },
    productImages: true,
  }),
  getProductsByCategory,
);
categoriesRoutes.route("/").get(getCategories);
//protected routes

categoriesRoutes.use(protect);
categoriesRoutes.route("/").post(authorize("admin"), createCategory);

categoriesRoutes
  .route("/:id")
  .put(authorize("admin"), updateCategory)
  .delete(authorize("admin"), deleteCategory);

export default categoriesRoutes;
