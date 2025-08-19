// import express from "express";
// import {
//   getCourses,
//   addCourse,
//   updateCourse,
//   deleteCourse
// } from "../controller/CourseController.js";
// import { adminMiddleware } from "../middlewares/adminMiddleware.js";
// import { authMiddleware } from "../middlewares/authMiddleware.js"; // existing auth check

// const router = express.Router();

// // Public: view all courses (requires login)
// router.get("/", authMiddleware, getCourses);

// // Admin: add, update, delete
// router.post("/", authMiddleware, adminMiddleware, addCourse);
// router.put("/:id", authMiddleware, adminMiddleware, updateCourse);
// router.delete("/:id", authMiddleware, adminMiddleware, deleteCourse);

// export default router;





import express from "express";
import { isAuthenticated, isAdmin } from "../middlewares/authMiddleware.js";
import {
  getCourses,
  addCourse,
  updateCourse,
  deleteCourse
} from "../controller/CourseController.js"; // ✅ tu controller import kelay

const router = express.Router();

// Create Course (Admin only)
router.post("/", isAuthenticated, isAdmin, addCourse);

// Get all courses
router.get("/", isAuthenticated, getCourses);

// Update Course (Admin only)
router.put("/:id", isAuthenticated, isAdmin, updateCourse);

// Delete Course (Admin only)
router.delete("/:id", isAuthenticated, isAdmin, deleteCourse);

export default router;


