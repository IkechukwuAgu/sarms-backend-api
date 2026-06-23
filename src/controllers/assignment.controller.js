const assignments = require("../data/assignments");
const courses = require("../data/courses");

const { v4: uuidv4 } = require("uuid");

const AppError = require("../utils/appError");

const paginate = require("../utils/paginate");

const createAssignment = (req, res, next) => {
  try {
    const { courseId, title, description, dueDate } = req.body;

    //Check if the course exist
    const course = courses.find((course) => {
      return course.id === courseId;
    });

    if (!course) {
      return next(new AppError("Course not found", 404));
    }

    const date = new Date().toLocaleString;

    // Create Assignment
    const newAssignment = {
      id: uuidv4(),
      courseId,
      title,
      description,
      dueDate,
      createdBy: req.user.id,
    };

    assignments.push(newAssignment);

    return res.status(201).json({
      success: true,
      message: "Assignment Created Succesfully",
      data: {
        id: newAssignment.id,
        courseId: newAssignment.courseId,
        title: newAssignment.id,
        description: newAssignment.description,
        dueDate: newAssignment.dueDate,
      },
    });
  } catch (error) {
    // console.log(error),

    next(error);
  }
};

const getAllAssignments = (req, res, next) => {
  try {
    let filteredAssignments = assignments;

    const { courseId, page, limit } = req.query;

    if (courseId) {
      filteredAssignments = assignments.filter(
        (assignment) => assignment.courseId === courseId,
      );
    }

    const result = paginate(filteredAssignments, page, limit);

    return res.status(200).json({
      success: true,
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
      data: result.data,
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

const getAssignmentById = (req, res, next) => {
  try {
    const { id } = req.params;

    const assignment = assignments.find((assignment) => assignment.id === id);

    if (!assignment) {
      return next(new AppError("Assignment not found", 404));
    }

    return res.status(200).json({
      success: true,
      data: assignment,
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

const updateAssignment = (req, res, next) => {
  try {
    const { id } = req.params;

    const assignment = assignments.find((a) => a.id === id);

    if (!assignment) {
      return next(new AppError("Assignment not found", 404));
    }

    // Ownership check
    if (req.user.role !== "admin" && assignment.createdBy !== req.user.id) {
      return next(new AppError("You cannot update this assignment", 403));
    }

    const { title, description, dueDate } = req.body;

    if (title) assignment.title = title;
    if (description) assignment.description = description;
    if (dueDate) assignment.dueDate = dueDate;

    return res.status(200).json({
      success: true,
      message: "Assignment updated successfully",
      data: assignment,
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

const deleteAssignment = (req, res, next) => {
  try {
    const { id } = req.params;

    const assignmentIndex = assignments.findIndex((a) => a.id === id);

    if (assignmentIndex === -1) {
      return next(new AppError("Assignment not found", 404));
    }

    const assignment = assignments[assignmentIndex];

    // Ownership check
    if (req.user.role !== "admin" && assignment.createdBy !== req.user.id) {
      return next(new AppError("You cannot delete this assignment", 404));
    }

    assignments.splice(assignmentIndex, 1);

    return res.status(200).json({
      success: true,
      message: "Assignment deleted successfully",
      data: assignment,
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

module.exports = {
  createAssignment,
  getAllAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
};
