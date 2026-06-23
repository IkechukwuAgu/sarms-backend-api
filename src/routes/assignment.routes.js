const express = require("express");
const router = express.Router();
const validate = require("../middleware/validate.middleware");
const {
  createAssignmentSchema,
  updateAssignmentSchema,
} = require("../validation/assignment.validation");
const {
  createAssignment,
  getAssignmentById,
  getAllAssignments,
  updateAssignment,
  deleteAssignment,
} = require("../controllers/assignment.controller");

const authMiddleware = require("../middleware/auth.middleware");

const roleMiddleware = require("../middleware/role.middleware");

router.post(
  "/",
  validate(createAssignmentSchema),
  authMiddleware,
  roleMiddleware("admin", "lecturer"),
  createAssignment,
);

router.get("/", authMiddleware, getAllAssignments);

router.get("/:id", authMiddleware, getAssignmentById);

router.patch(
  "/:id",
  validate(updateAssignmentSchema),
  authMiddleware,
  roleMiddleware("admin", "lecturer"),
  updateAssignment,
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "lecturer"),
  deleteAssignment,
);

module.exports = router;
