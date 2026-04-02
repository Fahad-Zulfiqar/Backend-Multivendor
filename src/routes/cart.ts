import { Router } from "express";
import {
  addProductToCart,
  removeProductFromCart,
  updateProductQuantity,
  getCart,
  clearCart,
} from "../controllers/cart.js";
import { protect } from "../middleware/auth.js";

const cartRoutes = Router();
//protected routes
cartRoutes.use(protect);
cartRoutes.route("/").post(addProductToCart).get(getCart);
cartRoutes.route("/:productId").put(updateProductQuantity);
cartRoutes.route("/clear").delete(clearCart);
cartRoutes.route("/:productId").delete(removeProductFromCart);

export default cartRoutes;
