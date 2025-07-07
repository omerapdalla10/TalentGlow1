import { AppError } from "../utils/app-error.js";


export const validate = (schema) => {
  return (req, res, next) => {
    const validationOptions = {
      abortEarly: false, 
      allowUnknown: true, 
      stripUnknown: true 
    };

    if (schema.body) {
      const { error, value } = schema.body.validate(req.body, validationOptions);
      
      if (error) {
        const errorMessage = error.details.map(detail => detail.message).join(', ');
        return next(new AppError(errorMessage, 400));
      }
      
      req.body = value;
    }

    next();
  };
};

export const validateTalentProfileUpdate = (req, res, next) => {
    const { skills, experience } = req.body;

    if (!skills || !Array.isArray(skills) || skills.length === 0) {
        return next(new AppError('Please provide your skills.', 400));
    }

    if (typeof experience === 'undefined' || experience === null || !Number.isInteger(experience) || experience < 0) {
        return next(new AppError('Please put your experience level (must be a non-negative number).', 400));
    }

    next();
};
