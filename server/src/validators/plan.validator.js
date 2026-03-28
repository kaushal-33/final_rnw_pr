const { z } = require('zod');

const createPlanSchema = z.object({
  name: z
    .string({ required_error: 'Plan name is required' })
    .trim()
    .min(1, 'Plan name cannot be empty')
    .max(100, 'Plan name cannot exceed 100 characters'),
  price: z
    .number({ required_error: 'Price is required' })
    .positive('Price must be a positive number'),
  durationInDays: z
    .number({ required_error: 'Duration is required' })
    .int('Duration must be a whole number')
    .positive('Duration must be a positive number'),
  features: z
    .array(z.string().trim().min(1, 'Feature cannot be empty'))
    .default([]),
});

const updatePlanSchema = createPlanSchema.partial();

module.exports = { createPlanSchema, updatePlanSchema };
