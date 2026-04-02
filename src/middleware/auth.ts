import { RequestHandler } from "express";
import { verifyAccessToken } from "../utils/token.js";
import { findUser } from "../services/user.service.js";

export const protect: RequestHandler = async (req, res, next) => {
  let token: string | undefined;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    res.status(401).json({ success: false, message: "Not authorized" });
    return;
  }

  try {
    const decoded = verifyAccessToken(token);

    if (!decoded) {
      res.status(401).json({ success: false, message: "Invalid token" });
      return;
    }

    const user = await findUser({ id: decoded.userId });

    if (!user) {
      throw new Error("User not found");
    }

    req.userId = decoded.userId;
    req.user = {
      id: user.id,
      name: user.name,
      role: user.role,
    };
    next();
  } catch (err) {
    res.status(401).json({ success: false, message: "Not authorized" });
  }
};

// ✅ Add authorize middleware
export const authorize = (...allowedRoles: string[]): RequestHandler => {
  return (req, res, next) => {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Not authenticated" });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: `User role '${req.user.role}' is not authorized. Allowed roles: ${allowedRoles.join(", ")}`,
      });
      return;
    }

    next();
  };
};
