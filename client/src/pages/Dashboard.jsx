import { useState, useEffect } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import PlanCard from '../components/PlanCard';
import StatCard from '../components/StatCard';

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [subscribing, setSubscribing] = useState(null);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/user/dashboard');
      setData(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleSubscribe = async (planId) => {
    setSubscribing(planId);
    try {
      await api.post('/user/subscribe', { planId });
      await fetchDashboard();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubscribing(null);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-screen">
          <div className="spinner"></div>
        </div>
      </>
    );
  }

  const { subscription, transactions, availablePlans } = data || {};

  return (
    <>
      <Navbar />
      <div className="page">
        <div className="container">
          {/* Header */}
          <div className="page-header fade-in">
            <h1 className="page-title">Welcome back, {user?.name} 👋</h1>
            <p className="page-subtitle">Here&apos;s your subscription overview</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {/* Subscription Status */}
          <div className="grid grid-4 fade-in" style={{ marginBottom: 32 }}>
            <StatCard
              icon="📋"
              label="Current Plan"
              value={subscription?.plan?.name || 'None'}
              color="var(--accent)"
            />
            <StatCard
              icon="📅"
              label="Days Remaining"
              value={subscription?.status === 'active' ? subscription.daysRemaining : '—'}
              color="var(--success)"
            />
            <StatCard
              icon="⚡"
              label="Status"
              value={subscription?.status === 'active' ? 'Active' : subscription?.status === 'expired' ? 'Expired' : 'No Plan'}
              color={subscription?.status === 'active' ? 'var(--success)' : 'var(--warning)'}
            />
            <StatCard
              icon="💰"
              label="Plan Price"
              value={subscription?.plan ? `$${subscription.plan.price}` : '—'}
              color="var(--accent)"
            />
          </div>

          {/* Progress Bar for Plan */}
          {subscription?.status === 'active' && subscription?.plan && (
            <div className="card fade-in" style={{ marginBottom: 32 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Plan Progress</span>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  {subscription.daysRemaining} of {subscription.plan.durationInDays} days remaining
                </span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${((subscription.plan.durationInDays - subscription.daysRemaining) / subscription.plan.durationInDays) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
          )}

          {/* Available Plans */}
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 16 }}>
              Available Plans
            </h2>
            <div className="grid grid-3 fade-in">
              {availablePlans?.map((plan) => (
                <PlanCard
                  key={plan._id}
                  plan={plan}
                  isCurrentPlan={subscription?.plan?._id === plan._id}
                  onSubscribe={subscribing ? null : handleSubscribe}
                />
              ))}
              {(!availablePlans || availablePlans.length === 0) && (
                <p style={{ color: 'var(--text-secondary)' }}>
                  No plans available yet. Contact your administrator.
                </p>
              )}
            </div>
          </div>

          {/* Transaction History */}
          <div className="fade-in">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 16 }}>
              Transaction History
            </h2>
            {transactions && transactions.length > 0 ? (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Plan</th>
                      <th>Amount</th>
                      <th>Type</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx) => (
                      <tr key={tx._id}>
                        <td>{new Date(tx.createdAt).toLocaleDateString()}</td>
                        <td>{tx.plan?.name || 'N/A'}</td>
                        <td>${tx.amount}</td>
                        <td>
                          <span className="badge badge-accent">{tx.type}</span>
                        </td>
                        <td>
                          <span
                            className={`badge ${
                              tx.status === 'completed'
                                ? 'badge-success'
                                : tx.status === 'pending'
                                ? 'badge-warning'
                                : 'badge-danger'
                            }`}
                          >
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: 40 }}>
                <p style={{ color: 'var(--text-secondary)' }}>No transactions yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
