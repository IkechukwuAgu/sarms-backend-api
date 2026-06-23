const express = require("express");
const router = express.Router();
const {
  createSubmission,
  getSubmissionById,
  getAllSubmissions,
  gradeSubmission,
} = require("../controllers/submission.controller");

const authMiddleware = require("../middleware/auth.middleware");

const roleMiddleware = require("../middleware/role.middleware");
const validate = require("../middleware/validate.middleware");
const {
  submissionSchema,
  gradeSchema,
} = require("../validation/submission.validation");

router.post(
  "/",
  validate(submissionSchema),
  authMiddleware,
  roleMiddleware("student"),
  createSubmission,
);

router.get("/", authMiddleware, getAllSubmissions);

router.get("/:id", authMiddleware, getSubmissionById);

router.patch(
  "/:id/grade",
  validate(gradeSchema),
  authMiddleware,
  roleMiddleware("admin", "lecturer"),
  gradeSubmission,
);

module.exports = router;
