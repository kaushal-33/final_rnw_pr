const express = require('express');
const router = express.Router();
const {
  createPlan,
  getPlans,
  getPlanById,
  updatePlan,
  deletePlan,
  getGlobalStats,
} = require('../controllers/admin.controller');
const verifyToken = require('../middleware/auth');
const checkRole = require('../middleware/rbac');
const validate = require('../middleware/validate');
const { createPlanSchema, updatePlanSchema } = require('../validators/plan.validator');

// All admin routes require authentication + admin role
router.use(verifyToken);
router.use(checkRole('admin'));

// Plan CRUD
router.post('/plans', validate(createPlanSchema), createPlan);
router.get('/plans', getPlans);
router.get('/plans/:id', getPlanById);
router.put('/plans/:id', validate(updatePlanSchema), updatePlan);
router.delete('/plans/:id', deletePlan);

// Global Stats
router.get('/stats', getGlobalStats);

module.exports = router;
