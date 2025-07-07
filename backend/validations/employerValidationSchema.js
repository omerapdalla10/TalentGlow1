import Joi from "joi";

export const employerValidationSchema = Joi.object({
    industry: Joi.string().trim(),
    hiringPreferences: Joi.object({
        skills: Joi.array().items(Joi.string()),
        locationPreference: Joi.string().valid('Remote', 'Somalia', 'Kenya').default('Remote')
    })
})
