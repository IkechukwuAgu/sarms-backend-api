const roleMiddleware = (...roles) => {
  return (req, res, next) => {
    try {
      const userRole = req.user.role;

      if (!roles.includes(userRole)) {
        return res.status(403).json({
          message: "Forbidden: You do not have permission",
        });
      }

      next();
    } catch (err) {
      return res.status(500).json({
        message: "Server error",
      });
    }
  };
};

module.exports = roleMiddleware;