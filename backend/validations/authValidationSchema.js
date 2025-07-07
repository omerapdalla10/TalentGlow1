import Joi from "joi";

export const registerValidationSchema = Joi.object({
  // Common fields for all users
  email: Joi.string().email().required().lowercase().trim().messages({
    "string.email": "Please provide a valid email address",
    "any.required": "Please provide your email",
  }),

  password: Joi.string()
    .min(8)
    .required()
    .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])"))
    .messages({
      "string.min": "Password must be at least 8 characters long",
      "string.pattern.base":
        "Password must contain at least one uppercase, one lowercase, one number and one special character",
      "any.required": "Please provide a password",
    }),

  fullName: Joi.string()
    .min(2)
    .max(50)
    .required()
    .trim()
    .pattern(/^[a-zA-Z\s]+$/)
    .messages({
      "string.empty": "Please provide your full name",
      "string.min": "Full name must be at least 2 characters long",
      "string.max": "Full name cannot exceed 50 characters",
      "string.pattern.base": "Full name can only contain letters and spaces",
      "any.required": "Please provide your full name",
    }),

  role: Joi.string().valid("employer", "talent").required().messages({
    "any.only": "Role must be either employer or talent",
    "any.required": "Please select your role",
  }),

  phone: Joi.string()
    .required()
    .pattern(/^\+?\d{8,15}$/)
    .messages({
      "string.pattern.base": "Please provide a valid phone number",
      "any.required": "Please provide your phone number",
    }),

  location: Joi.string()
    .required()
    .valid("Somalia", "Kenya", "Global")
    .messages({
      "any.only": "Location must be either Somalia, Kenya or Global",
      "any.required": "Please provide your location",
    }),

  // Talent-specific fields
  skills: Joi.array()
    .items()
    .when("role", {
      is: "talent",
      then: Joi.array().items(Joi.string()).required().messages({
        "string.empty": "Please provide your skills",
        "any.required": "Please provide your skills",
      }),
      otherwise: Joi.forbidden(),
    }),

  experience: Joi.number().when("role", {
    is: "talent",
    then: Joi.required().messages({
      "any.only": "Please put a valid experience level",
      "any.required": "Please put your experience level",
    }),
    otherwise: Joi.forbidden(),
  }),

  // Employer-specific fields
  industry: Joi.string().when("role", {
    is: "employer",
    then: Joi.string().required().messages({
      "string.empty": "Please provide your industry",
      "any.required": "Please provide your industry",
    }),
    otherwise: Joi.forbidden(),
  }),
});

export const loginValidationSchema = Joi.object({
  email: Joi.string().email().required().lowercase().trim().messages({
    "string.email": "Please provide a valid email address",
    "any.required": "Please provide your email",
  }),

  password: Joi.string().required().messages({
    "any.required": "Please provide a password",
  }),
});

export const forgotPasswordValidationSchema = Joi.object({
  email: Joi.string().email().required().lowercase().trim().messages({
    "string.email": "Please provide a valid email address",
    "any.required": "Please provide your email",
  }),
});

export const resetPasswordValidationSchema = Joi.object({
  password: Joi.string().min(8).required().messages({
    "string.min": "Password must be at least 8 characters long",
    "any.required": "Please provide a new password",
  }),
});


