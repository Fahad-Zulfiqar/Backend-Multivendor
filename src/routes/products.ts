import { Router } from "express";
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImages,
  deleteProductImage,
  updateProductCategories,
} from "../controllers/products.js";
import { protect, authorize } from "../middleware/auth.js";
import advancedResults from "../middleware/advanceResults.js";
import upload from "../middleware/multer.js";

const productRoutes = Router({ mergeParams: true });

productRoutes.route("/").get(
  advancedResults("product", {
    shop: {
      select: {
        id: true,
        name: true,
        shopImage: true,
      },
    },
    productImages: true,
    categories: true,
  }),
  getProducts,
);

productRoutes.route("/:id").get(getProduct);

//protected routes
productRoutes.use(protect, authorize("vendor", "admin"));
productRoutes.route("/").post(upload.array("productImages", 5), createProduct);
productRoutes
  .route("/:id/images")
  .put(upload.array("productImages", 5), uploadProductImages);

productRoutes.route("/:id/images/:imageId").delete(deleteProductImage);
productRoutes
  .route("/:id")
  .put(upload.array("productImages", 5), updateProduct)
  .delete(deleteProduct);

productRoutes.route("/:id/categories").put(updateProductCategories);

export default productRoutes;
