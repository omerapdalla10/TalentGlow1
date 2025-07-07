import Joi from "joi";

export const createDocumentValidationSchema = Joi.object({
    talentId: Joi.string().hex().length(24).required().messages({
        'string.hex': 'Talent ID must be a valid ID',
        'string.length': 'Talent ID must be a valid ID',
        'any.required': 'Talent ID is required'
    }),
    type: Joi.string().valid('ID', 'Diploma', 'Certificate').default('ID').messages({
        'any.only': 'Document type must be one of: ID, Diploma, Certificate'
    }),
    fileUrl: Joi.string().uri().messages({
        'string.uri': 'File URL must be a valid URL'
    }),
    status: Joi.string().valid('Pending', 'Verified', 'Rejected').default('Pending'),
    verifiedBy: Joi.string().hex().length(24),
    paymentId: Joi.string().hex().length(24)
});
export const updateDocumentValidationSchema = Joi.object({
    talentId: Joi.string().hex().length(24).required().messages({
        'string.hex': 'Talent ID must be a valid ID',
        'string.length': 'Talent ID must be a valid ID',
        'any.required': 'Talent ID is required'
    }),
    type: Joi.string().valid('ID', 'Diploma', 'Certificate').default('ID').messages({
        'any.only': 'Document type must be one of: ID, Diploma, Certificate'
    }),
    fileUrl: Joi.string().uri().messages({
        'string.uri': 'File URL must be a valid URL'
    }),
    status: Joi.string().valid('Pending', 'Verified', 'Rejected').default('Pending'),
    verifiedBy: Joi.string().hex().length(24),
    paymentId: Joi.string().hex().length(24)
}).min(1).messages({
    'object.min': 'Please provide at least one field to update'
});;