const User = require('../models/User');
const SubscriptionPlan = require('../models/SubscriptionPlan');
const Transaction = require('../models/Transaction');

class UserService {
  /**
   * Get dashboard data for a user.
   * @param {string} userId
   * @returns {Object} Dashboard data
   */
  async getDashboard(userId) {
    const user = await User.findById(userId)
      .populate('currentPlan')
      .select('-password');

    if (!user) {
      const error = new Error('User not found.');
      error.statusCode = 404;
      throw error;
    }

    // Calculate plan status
    let planStatus = 'none';
    let daysRemaining = 0;

    if (user.currentPlan && user.planExpiresAt) {
      const now = new Date();
      if (user.planExpiresAt > now) {
        planStatus = 'active';
        daysRemaining = Math.ceil(
          (user.planExpiresAt - now) / (1000 * 60 * 60 * 24)
        );
      } else {
        planStatus = 'expired';
      }
    }

    // Get transaction history
    const transactions = await Transaction.find({ user: userId })
      .populate('plan', 'name price')
      .sort({ createdAt: -1 })
      .limit(20);

    // Get available plans
    const availablePlans = await SubscriptionPlan.find({ isActive: true }).sort({
      price: 1,
    });

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
      subscription: {
        plan: user.currentPlan,
        expiresAt: user.planExpiresAt,
        status: planStatus,
        daysRemaining,
      },
      transactions,
      availablePlans,
    };
  }

  /**
   * Subscribe a user to a plan.
   * @param {string} userId
   * @param {string} planId
   * @returns {Object} Updated subscription info
   */
  async subscribeToPlan(userId, planId) {
    const plan = await SubscriptionPlan.findById(planId);
    if (!plan) {
      const error = new Error('Subscription plan not found.');
      error.statusCode = 404;
      throw error;
    }

    if (!plan.isActive) {
      const error = new Error('This plan is no longer available.');
      error.statusCode = 400;
      throw error;
    }

    const user = await User.findById(userId).populate('currentPlan');
    if (!user) {
      const error = new Error('User not found.');
      error.statusCode = 404;
      throw error;
    }

    // Determine transaction type
    let transactionType = 'new';
    if (user.currentPlan) {
      if (plan.price > user.currentPlan.price) {
        transactionType = 'upgrade';
      } else if (plan.price < user.currentPlan.price) {
        transactionType = 'downgrade';
      } else {
        transactionType = 'renewal';
      }
    }

    // Calculate expiration date
    const now = new Date();
    const expiresAt = new Date(
      now.getTime() + plan.durationInDays * 24 * 60 * 60 * 1000
    );

    // Create transaction
    const transaction = await Transaction.create({
      user: userId,
      plan: planId,
      amount: plan.price,
      type: transactionType,
      status: 'completed',
    });

    // Update user's subscription
    user.currentPlan = plan._id;
    user.planExpiresAt = expiresAt;
    await user.save();

    return {
      subscription: {
        plan,
        expiresAt,
        status: 'active',
        daysRemaining: plan.durationInDays,
      },
      transaction,
    };
  }
}

module.exports = new UserService();
