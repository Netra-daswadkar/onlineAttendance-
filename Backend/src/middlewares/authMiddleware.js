
// import jwt from 'jsonwebtoken';
// import { User } from '../models/AuthModel.js';

// export const isAuthenticated= async (req, res, next) => {
//   try {
//     const token = req.headers.authorization?.split(" ")[1];
//     console.log("🔐 Received Token:", token); // 👈 हे टाक
//     if (!token) {
//       return res.status(401).json({ message: "No token provided" });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     console.log("✅ Decoded User:", decoded); // 👈 हे टाक
//     req.user = decoded; // decoded मधून userId मिळतो
//     next();
//   } catch (error) {
//     return res.status(401).json({ message: "Invalid or expired token" });
//   }
// };

// // ✅ Only Admin Access
// export const isAdmin = async (req, res, next) => {
//   try {
//     const user = await User.findById(req.user._id);
//     if (user.role !== "admin") {
//       return res.status(403).json({ message: "Access denied: Not an Admin" });
//     }
//     next();
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

import jwt from "jsonwebtoken";
import { User } from "../models/AuthModel.js";

// ✅ Middleware: Check if user is logged in
export const isAuthenticated = async (req, res, next) => {
  try {
    let token;

    // Check for token in Authorization header
    if (req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "Not authorized, token missing" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user from DB (remove password from output)
   req.user = await User.findById(decoded.UserId).select("-password");



    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

// ✅ Middleware: Admin-only access
export const isAdmin = (req, res, next) => {
  if (req.user?.role === "admin") {
    return next();
  }
  return res.status(403).json({ message: "Access denied: Admins only" });
};



