const express = require("express");
const router = express.Router();

const roleMiddleware = require("../middleware/role.middleware");

const authMiddleware = require("../middleware/auth.middleware");

const validate = require("../middleware/validate.middleware");

const {
  registerSchema,
  loginSchema,
} = require("../validation/auth.validation");

const { register, login } = require("../controllers/auth.controller");

router.post("/register", validate(registerSchema), register);

router.post("/login", validate(loginSchema), login);

router.get("/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You have access",
    user: req.user,
  });
});

router.get(
  "/admin-only",
  authMiddleware,
  roleMiddleware("admin"),
  (req, res) => {
    res.json({
      message: "Welcome Admin",
    });
  },
);

module.exports = router;
