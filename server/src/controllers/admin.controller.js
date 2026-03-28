const adminService = require('../services/admin.service');

/**
 * POST /api/admin/plans
 */
const createPlan = async (req, res, next) => {
  try {
    const plan = await adminService.createPlan(req.body);

    res.status(201).json({
      success: true,
      message: 'Plan created successfully.',
      data: { plan },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/plans
 */
const getPlans = async (req, res, next) => {
  try {
    const plans = await adminService.getPlans();

    res.status(200).json({
      success: true,
      data: { plans },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/plans/:id
 */
const getPlanById = async (req, res, next) => {
  try {
    const plan = await adminService.getPlanById(req.params.id);

    res.status(200).json({
      success: true,
      data: { plan },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/admin/plans/:id
 */
const updatePlan = async (req, res, next) => {
  try {
    const plan = await adminService.updatePlan(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: 'Plan updated successfully.',
      data: { plan },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/admin/plans/:id
 */
const deletePlan = async (req, res, next) => {
  try {
    await adminService.deletePlan(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Plan deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/stats
 */
const getGlobalStats = async (req, res, next) => {
  try {
    const stats = await adminService.getGlobalStats();

    res.status(200).json({
      success: true,
      data: { stats },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPlan,
  getPlans,
  getPlanById,
  updatePlan,
  deletePlan,
  getGlobalStats,
};
