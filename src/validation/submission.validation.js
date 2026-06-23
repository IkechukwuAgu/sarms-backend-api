const Joi = require("joi");

const submissionSchema = Joi.object({
  assignmentId: Joi.string().required(),

  submissionText: Joi.string().required(),
});

const gradeSchema = Joi.object({
  grade: Joi.number()
    .min(0)
    .max(100)
    .required(),

  feedback: Joi.string().required(),
});


module.exports = {submissionSchema,gradeSchema};