import { useState, useEffect } from 'react';
import { api } from '../api/client';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import Modal from '../components/Modal';

const emptyPlan = { name: '', price: '', durationInDays: '', features: '' };

export default function AdminPanel() {
  const [stats, setStats] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [form, setForm] = useState(emptyPlan);
  const [saving, setSaving] = useState(false);

  const fetchData = async () => {
    try {
      const [statsRes, plansRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/plans'),
      ]);
      setStats(statsRes.data.stats);
      setPlans(plansRes.data.plans);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openCreate = () => {
    setEditingPlan(null);
    setForm(emptyPlan);
    setModalOpen(true);
  };

  const openEdit = (plan) => {
    setEditingPlan(plan);
    setForm({
      name: plan.name,
      price: plan.price.toString(),
      durationInDays: plan.durationInDays.toString(),
      features: plan.features.join(', '),
    });
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this plan?')) return;
    try {
      await api.delete(`/admin/plans/${id}`);
      await fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      name: form.name,
      price: parseFloat(form.price),
      durationInDays: parseInt(form.durationInDays, 10),
      features: form.features
        .split(',')
        .map((f) => f.trim())
        .filter(Boolean),
    };

    try {
      if (editingPlan) {
        await api.put(`/admin/plans/${editingPlan._id}`, payload);
      } else {
        await api.post('/admin/plans', payload);
      }
      setModalOpen(false);
      await fetchData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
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

  return (
    <>
      <Navbar />
      <div className="page">
        <div className="container">
          {/* Header */}
          <div className="page-header fade-in">
            <h1 className="page-title">Admin Panel 🛠️</h1>
            <p className="page-subtitle">Manage subscription plans and view platform statistics</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {/* Global Stats */}
          <div className="grid grid-4 fade-in" style={{ marginBottom: 40 }}>
            <StatCard
              icon="👥"
              label="Total Users"
              value={stats?.totalUsers ?? 0}
              color="var(--accent)"
            />
            <StatCard
              icon="✅"
              label="Active Subscriptions"
              value={stats?.activeSubscriptions ?? 0}
              color="var(--success)"
            />
            <StatCard
              icon="💰"
              label="Total Revenue"
              value={`$${stats?.totalRevenue ?? 0}`}
              color="var(--warning)"
            />
            <StatCard
              icon="📦"
              label="Total Plans"
              value={stats?.totalPlans ?? 0}
              color="hsl(280, 85%, 60%)"
            />
          </div>

          {/* Plans Management */}
          <div className="fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Subscription Plans</h2>
              <button className="btn btn-primary" onClick={openCreate}>
                + Create Plan
              </button>
            </div>

            {plans.length > 0 ? (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Price</th>
                      <th>Duration</th>
                      <th>Features</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plans.map((plan) => (
                      <tr key={plan._id}>
                        <td style={{ fontWeight: 600 }}>{plan.name}</td>
                        <td>${plan.price}</td>
                        <td>{plan.durationInDays} days</td>
                        <td>
                          <span style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem' }}>
                            {plan.features.length} feature{plan.features.length !== 1 ? 's' : ''}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${plan.isActive ? 'badge-success' : 'badge-danger'}`}>
                            {plan.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button className="btn btn-secondary btn-sm" onClick={() => openEdit(plan)}>
                              ✏️ Edit
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(plan._id)}>
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: 48 }}>
                <p style={{ fontSize: '1.1rem', marginBottom: 8 }}>No plans created yet</p>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
                  Create your first subscription plan to get started.
                </p>
                <button className="btn btn-primary" onClick={openCreate}>
                  + Create Your First Plan
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create / Edit Plan Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingPlan ? 'Edit Plan' : 'Create New Plan'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="plan-name">Plan Name</label>
            <input
              id="plan-name"
              className="form-input"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Pro Plan"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="plan-price">Price ($)</label>
            <input
              id="plan-price"
              className="form-input"
              type="number"
              step="0.01"
              min="0"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="29.99"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="plan-duration">Duration (days)</label>
            <input
              id="plan-duration"
              className="form-input"
              type="number"
              min="1"
              value={form.durationInDays}
              onChange={(e) => setForm({ ...form, durationInDays: e.target.value })}
              placeholder="30"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="plan-features">Features (comma-separated)</label>
            <input
              id="plan-features"
              className="form-input"
              type="text"
              value={form.features}
              onChange={(e) => setForm({ ...form, features: e.target.value })}
              placeholder="Feature 1, Feature 2, Feature 3"
            />
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : editingPlan ? 'Update Plan' : 'Create Plan'}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
