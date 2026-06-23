const express = require("express");
const router = express.Router();
const validate = require("../middleware/validate.middleware");
const {
  createCourseSchema,
  updateCourseSchema,
} = require("../validation/course.validation");
const {
  createCourse,
  getCourseById,
  getAllCourses,
  updateCourse,
  deleteCourse,
} = require("../controllers/course.controller");

const authMiddleware = require("../middleware/auth.middleware");

const roleMiddleware = require("../middleware/role.middleware");

router.post(
  "/",
  validate(createCourseSchema),
  authMiddleware,
  roleMiddleware("admin", "lecturer"),
  createCourse,
);

router.get("/", authMiddleware, getAllCourses);

router.get("/:id", authMiddleware, getCourseById);

router.patch(
  "/:id",
  validate(updateCourseSchema),
  authMiddleware,
  roleMiddleware("admin", "lecturer"),
  updateCourse,
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "lecturer"),
  deleteCourse,
);

module.exports = router;
