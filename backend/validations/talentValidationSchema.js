import Joi from "joi";

export const talentValidationSchema = Joi.object({
    userId: Joi.string().hex().length(24).required().messages({
        'string.hex': 'User ID must be a valid ID',
        'string.length': 'User ID must be a valid ID',
        'any.required': 'User ID is required'
    }),
    firstName: Joi.string().required().trim().messages({
        'string.empty': 'Please provide your first name',
        'any.required': 'Please provide your first name'
    }),
    lastName: Joi.string().required().trim().messages({
        'string.empty': 'Please provide your last name',
        'any.required': 'Please provide your last name'
    }),
    skills: Joi.array().items(Joi.string()),
    experience: Joi.number().min(0),
    availability: Joi.string(),
    screeningStatus: Joi.string().valid('Pending', 'Approved', 'Rejected').default('Pending'),
    isReadyToWork: Joi.boolean(),
    documents: Joi.array().items(Joi.string().hex().length(24)),
    portfolioUrl: Joi.string().uri().allow('').optional().messages({
        'string.uri': 'Portfolio URL must be a valid URL'
    })
})


export const updateTalentValidationSchema = Joi.object({
    firstName: Joi.string().trim(),
    lastName: Joi.string().trim(),
    skills: Joi.array().items(Joi.string()),
    experience: Joi.number().min(0),
    availability: Joi.string(),
    screeningStatus: Joi.string().valid('Pending', 'Approved', 'Rejected'),
    isReadyToWork: Joi.boolean(),
    documents: Joi.array().items(Joi.string().hex().length(24)),
    portfolioUrl: Joi.string().uri().allow('').optional().messages({
        'string.uri': 'Portfolio URL must be a valid URL'
    })
}).min(1).messages({
    'object.min': 'Please provide at least one field to update'
});