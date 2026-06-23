const { v4: uuidv4 } = require("uuid");
const courses = require("../data/courses");
const AppError = require("../utils/appError");
const paginate = require("../utils/paginate");

const createCourse = (req, res, next) => {
  try {
    //Check if the course exist
    const { courseCode, title, description } = req.body;

    const existingCourse = courses.find((c) => {
      return (
        c.courseCode === courseCode &&
        c.title === title &&
        c.description === description
      );
    });

    if (existingCourse) {
      return next(new AppError("Course already exist", 409));
    }

    const newCourse = {
      id: uuidv4(),
      courseCode,
      title,
      description,
      lecturerId: req.user.id,
    };

    courses.push(newCourse);

    return res.status(200).json({
      success: true,
      message: "Course created  succesfully",
      data: newCourse,
    });
  } catch (error) {
    console.log("Error:", error);

    next(error);
  }
};


const getAllCourses = (req, res, next) => {
  try {
    //Course Search
    const { search } = req.query;

    let filteredCourses = courses;

    if (search) {
      filteredCourses = courses.filter((course) =>
        course.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    //Course Pagination
    const { page, limit } = req.query;

    if (page < 1 || limit < 1) {
      return next(new AppError("Page and limit must be greater than 0", 400));
    }

    const result = paginate(filteredCourses, page, limit);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

const getCourseById = (req, res, next) => {
  try {
    const { id } = req.params;

    const course = courses.find((course) => course.id === id);

    if (!course) {
      return next(new AppError("Course not found", 404));
    }

    return res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

const updateCourse = (req, res, next) => {
  try {
    const { id } = req.params;

    const course = courses.find((c) => c.id === id);

    if (!course) {
      return next(new AppError("Course not found", 404));
    }

    // Only owner or admin can update
    if (req.user.role !== "admin" && course.lecturerId !== req.user.id) {
      return next(new AppError("You cannot update this course", 403));
    }

    const { courseCode, title, description } = req.body;

    if (courseCode) course.courseCode = courseCode;
    if (title) course.title = title;
    if (description) course.description = description;

    return res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: course,
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

const deleteCourse = (req, res, next) => {
  try {
    const { id } = req.params;

    const courseIndex = courses.findIndex((course) => course.id === id);

    if (courseIndex === -1) {
      return next(new AppError("Course not found", 404));
    }

    const course = courses[courseIndex];

    // Only owner or admin can delete
    if (req.user.role !== "admin" && course.lecturerId !== req.user.id) {
      return next(new AppError("You cannot delete this course"));
    }

    courses.splice(courseIndex, 1);

    return res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

module.exports = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
};
