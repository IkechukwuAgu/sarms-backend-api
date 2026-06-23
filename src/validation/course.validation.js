const Joi = require("joi");

const createCourseSchema = Joi.object({
  courseCode: Joi.string().required(),

  title: Joi.string().required(),

  description: Joi.string().required(),
});

const updateCourseSchema = Joi.object({
  courseCode: Joi.string(),

  title: Joi.string(),

  description: Joi.string(),
});

module.exports = { createCourseSchema, updateCourseSchema };
