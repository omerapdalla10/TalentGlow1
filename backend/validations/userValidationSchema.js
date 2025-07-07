import Joi from "joi";

export const updatePasswordValidationSchema = Joi.object({
  currentPassword: Joi.string().required().messages({
    "any.required": "Please provide your current password",
  }),
  newPassword: Joi.string().min(8).required().messages({
    "string.min": "New password must be at least 8 characters long",
    "any.required": "Please provide a new password",
  }),
});

export const updateUserValidationSchema = Joi.object({
  fullName: Joi.string().min(2).max(50).trim().messages({
    "string.min": "Full name must be at least 2 characters long",
    "string.max": "Full name cannot exceed 50 characters",
  }),
  email: Joi.string().email().lowercase().trim().messages({
    "string.email": "Please provide a valid email address",
  }),
  phone: Joi.string().pattern(/^\+?\d{8,15}$/).messages({
    "string.pattern.base": "Please provide a valid phone number",
  }),
  location: Joi.string().valid("Somalia", "Kenya", "Global").messages({
    "any.only": "Location must be either Somalia, Kenya or Global",
  }),
}).min(1).messages({
  "object.min": "Please provide at least one field to update",
});