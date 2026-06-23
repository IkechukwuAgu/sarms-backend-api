require("dotenv").config();

const express = require("express");
const app = express();
const authRoutes = require("./routes/auth.routes");
const courseRoutes = require("./routes/course.routes");
const assignmentRoutes = require("./routes/assignment.routes")
const submissionRoutes = require("./routes/submission.routes");
const errorHandler = require("./middleware/error.middleware");

app.use(express.json());
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/courses", courseRoutes);
app.use("/api/v1/assignments", assignmentRoutes);
app.use("/api/v1/submissions", submissionRoutes);
app.use(errorHandler)

const PORT = process.env.PORT || 3090;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
