const { z } = require('zod');

const subscribePlanSchema = z.object({
  planId: z
    .string({ required_error: 'Plan ID is required' })
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid plan ID format'),
});

module.exports = { subscribePlanSchema };
