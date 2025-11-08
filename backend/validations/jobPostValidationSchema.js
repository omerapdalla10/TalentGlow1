import Joi from "joi";

export const createjobPostValidationSchema = Joi.object({
    title: Joi.string().required().trim().messages({
        'string.empty': 'Please provide a title',
        'any.required': 'Please provide a title'
    }),
    description: Joi.string().required().trim().messages({
        'string.empty': 'Please provide a description',
        'any.required': 'Please provide a description'
    }),
    requiredSkills: Joi.array().items(Joi.string()),
    experience: Joi.number().min(0),
    budget: Joi.number().min(0),
    location: Joi.string().valid('Remote', 'Somalia', 'Kenya').default('Remote'),
    employmentType: Joi.string().valid('Full-time', 'Part-time', 'Contract', 'Freelance').default('Full-time'),
    status: Joi.string().valid('Open', 'Closed', 'Filled').default('Open')
});

export const updatejobPostValidationSchema = Joi.object({
    title: Joi.string().trim().messages({
        'string.empty': 'Please provide a title'
    }),
    description: Joi.string().trim().messages({
        'string.empty': 'Please provide a description'
    }),
    requiredSkills: Joi.array().items(Joi.string()),
    experience: Joi.number().min(0),
    budget: Joi.number().min(0),
    location: Joi.string().valid('Remote', 'Somalia', 'Kenya'),
    employmentType: Joi.string().valid('Full-time', 'Part-time', 'Contract', 'Freelance'),
    status: Joi.string().valid('Open', 'Closed', 'Filled'),
    matchedTalents: Joi.array().items(Joi.string().hex().length(24))
}).min(1).messages({
    'object.min': 'Please provide at least one field to update'
});