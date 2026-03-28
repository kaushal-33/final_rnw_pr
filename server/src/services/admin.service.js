const SubscriptionPlan = require('../models/SubscriptionPlan');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

class AdminService {
  // ─── Plan CRUD ───

  async createPlan(data) {
    const existing = await SubscriptionPlan.findOne({ name: data.name });
    if (existing) {
      const error = new Error('A plan with this name already exists.');
      error.statusCode = 409;
      throw error;
    }
    return SubscriptionPlan.create(data);
  }

  async getPlans() {
    return SubscriptionPlan.find().sort({ price: 1 });
  }

  async getPlanById(id) {
    const plan = await SubscriptionPlan.findById(id);
    if (!plan) {
      const error = new Error('Plan not found.');
      error.statusCode = 404;
      throw error;
    }
    return plan;
  }

  async updatePlan(id, data) {
    const plan = await SubscriptionPlan.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    if (!plan) {
      const error = new Error('Plan not found.');
      error.statusCode = 404;
      throw error;
    }
    return plan;
  }

  async deletePlan(id) {
    const plan = await SubscriptionPlan.findByIdAndDelete(id);
    if (!plan) {
      const error = new Error('Plan not found.');
      error.statusCode = 404;
      throw error;
    }
    return plan;
  }

  // ─── Global Stats ───

  async getGlobalStats() {
    const now = new Date();

    const [totalUsers, activeSubscriptions, totalRevenue, totalPlans] =
      await Promise.all([
        User.countDocuments(),
        User.countDocuments({
          currentPlan: { $ne: null },
          planExpiresAt: { $gt: now },
        }),
        Transaction.aggregate([
          { $match: { status: 'completed' } },
          { $group: { _id: null, total: { $sum: '$amount' } } },
        ]),
        SubscriptionPlan.countDocuments(),
      ]);

    return {
      totalUsers,
      activeSubscriptions,
      totalRevenue: totalRevenue[0]?.total || 0,
      totalPlans,
    };
  }
}

module.exports = new AdminService();
