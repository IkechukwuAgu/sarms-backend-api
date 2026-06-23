const Joi = require("joi");

const createAssignmentSchema = Joi.object({
  courseId: Joi.string().required(),

  title: Joi.string().required(),

  description: Joi.string().required(),

  dueDate: Joi.date().required(),
});

const updateAssignmentSchema = Joi.object({
  courseId: Joi.string(),

  title: Joi.string(),

  description: Joi.string(),

  dueDate: Joi.date(),
});

module.exports = {createAssignmentSchema, updateAssignmentSchema};
