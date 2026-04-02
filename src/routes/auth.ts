import { Router } from "express";
import {
  forgotPassword,
  getMe,
  login,
  refreshToken,
  resetPassword,
  signUp,
  updateProfile,
  updateProfilePassword,
} from "../controllers/auth.js";
import { protect } from "../middleware/auth.js";

const authRoutes: Router = Router();

authRoutes.route("/login").post(login);
authRoutes.route("/signup").post(signUp);
authRoutes.route("/refresh-token").post(refreshToken);
authRoutes.route("/forgot-password").post(forgotPassword);
authRoutes.route("/reset-password/:resettoken").put(resetPassword);
//protected routes
authRoutes.use(protect);
authRoutes.route("/me").get(getMe);
authRoutes.route("/updateProfile").put(updateProfile);
authRoutes.route("/updatePassword").put(updateProfilePassword);

export default authRoutes;
