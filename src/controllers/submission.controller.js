const submissionSchema = require("../validation/submission.validation");
const { v4: uuidv4 } = require("uuid");
const submissions = require("../data/submissions");
const assignments = require("../data/assignments");
const AppError = require("../utils/appError");
const paginate = require("../utils/paginate");

const createSubmission = (req, res, next) => {
  try {
    const { assignmentId, submissionText } = req.body;

    // Check if the assignment exist
    const assignmentExist = assignments.find((a) => a.id === assignmentId);

    if (!assignmentExist) {
      return next(new AppError("Assignment  not found", 404));
    }

    // Check if submission exist
    const submissionExist = submissions.find(
      (s) => s.assignmentId === assignmentId && s.studentId === req.user.id,
    );

    if (submissionExist) {
      return next(
        new AppError("you have already submitted the assignment  ", 409),
      );
    }

    const newSubmission = {
      id: uuidv4(),
      assignmentId,
      studentId: req.user.id,
      submissionText,
      submittedAt: new Date().toISOString(),
      grade: null,
      feedback: null,
    };

    submissions.push(newSubmission);

    res.status(201).json({
      success: true,
      message: "submission succesful",
      data: newSubmission,
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

const getAllSubmissions = (req, res, next) => {
  try {
    if (req.user.role === "student") {
      const studentSubmissions = submissions.filter(
        (s) => s.studentId === req.user.id,
      );

      return res.status(200).json({
        count: studentSubmissions.length,
        submissions: studentSubmissions,
      });
    }

    const { page, limit } = req.query;

    if (page < 1 || limit < 1) {
      return next(new AppError("Page and limit must be greater than 0", 400));
    }

    const result = paginate(submissions, page, limit);

    return res.status(200).json({
      success: true,
      count: submissions.length,
      data: submissions,
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

const getSubmissionById = (req, res, next) => {
  try {
    const { id } = req.params;

    const submission = submissions.find((s) => s.id === id);

    if (!submission) {
      return next(new AppError("Submission not found", 404));
    }

    // Students can only view their own submission
    if (req.user.role === "student" && submission.studentId !== req.user.id) {
      return next(new AppError("You cannot view this submission", 403));
    }

    return res.status(200).json({
      success: true,
      data: submission,
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

const gradeSubmission = (req, res, next) => {
  try {
    const { id } = req.params;

    const submission = submissions.find((s) => s.id === id);

    if (!submission) {
      return next(new AppError("Submission not found", 404));
    }

    const { grade, feedback } = req.body;

    submission.grade = grade;
    submission.feedback = feedback;

    return res.status(200).json({
      success: true,
      message: "Submission graded successfully",
      data: submission,
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

module.exports = {
  createSubmission,
  getAllSubmissions,
  getSubmissionById,
  gradeSubmission,
};
