const userService = require('../services/user.service');

/**
 * GET /api/user/dashboard
 */
const getDashboard = async (req, res, next) => {
  try {
    const dashboard = await userService.getDashboard(req.user._id);

    res.status(200).json({
      success: true,
      data: dashboard,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/user/subscribe
 */
const subscribeToPlan = async (req, res, next) => {
  try {
    const result = await userService.subscribeToPlan(
      req.user._id,
      req.body.planId
    );

    res.status(200).json({
      success: true,
      message: 'Subscription updated successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard, subscribeToPlan };
