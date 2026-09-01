import React, { useState } from 'react';

export default function CriminalForm({ onAddCriminal }) {
  const [formData, setFormData] = useState({
    name: '',
    alias: '',
    role: 'Member',
    riskLevel: 'Medium',
    status: 'Active',
    location: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    onAddCriminal(formData);
    setFormData({
      name: '',
      alias: '',
      role: 'Member',
      riskLevel: 'Medium',
      status: 'Active',
      location: '',
      notes: ''
    });
  };

  return (
    <div className="card">
      <h3 className="card-title">Add Criminal Node</h3>
      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label className="label">Full Name *</label>
          <input
            type="text"
            required
            placeholder="e.g. John 'The Falcon' Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="input"
          />
        </div>

        <div className="form-group">
          <label className="label">Alias / Codename</label>
          <input
            type="text"
            placeholder="e.g. Falcon"
            value={formData.alias}
            onChange={(e) => setFormData({ ...formData, alias: e.target.value })}
            className="input"
          />
        </div>

        <div className="form-group">
          <label className="label">Role</label>
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="input"
          >
            <option value="Boss">Boss / Leader</option>
            <option value="Enforcer">Enforcer</option>
            <option value="Financial Handler">Financial Handler</option>
            <option value="Logistics">Logistics</option>
            <option value="Weapons Specialist">Weapons Specialist</option>
            <option value="Courier">Courier</option>
            <option value="Member">Member</option>
          </select>
        </div>

        <div className="form-group">
          <label className="label">Risk Level</label>
          <select
            value={formData.riskLevel}
            onChange={(e) => setFormData({ ...formData, riskLevel: e.target.value })}
            className="input"
          >
            <option value="Low">Low Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="High">High Risk</option>
            <option value="Critical">Critical Risk</option>
          </select>
        </div>

        <div className="form-group">
          <label className="label">Status</label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            className="input"
          >
            <option value="Active">Active</option>
            <option value="Under Surveillance">Under Surveillance</option>
            <option value="Wanted">Wanted</option>
            <option value="In Custody">In Custody</option>
          </select>
        </div>

        <div className="form-group">
          <label className="label">Location</label>
          <input
            type="text"
            placeholder="e.g. New York, USA"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="input"
          />
        </div>

        <div className="form-group full-width">
          <label className="label">Notes / Intelligence</label>
          <textarea
            rows="2"
            placeholder="Key intel, activities, or history..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="input"
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary full-width">
          + Add Criminal Node
        </button>
      </form>
    </div>
  );
}
