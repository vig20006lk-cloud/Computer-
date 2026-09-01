import React, { useState } from 'react';

export default function RelationshipForm({ nodes, onAddRelationship }) {
  const [formData, setFormData] = useState({
    source: '',
    target: '',
    relationshipType: 'Associate',
    strength: 5,
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.source || !formData.target) return;
    if (formData.source === formData.target) {
      alert('Source and Target criminals must be different.');
      return;
    }
    onAddRelationship(formData);
    setFormData({
      source: '',
      target: '',
      relationshipType: 'Associate',
      strength: 5,
      notes: ''
    });
  };

  return (
    <div className="card">
      <h3 className="card-title">Add Network Link / Relationship</h3>
      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label className="label">Source Node *</label>
          <select
            required
            value={formData.source}
            onChange={(e) => setFormData({ ...formData, source: e.target.value })}
            className="input"
          >
            <option value="">Select Criminal 1</option>
            {nodes.map((node) => (
              <option key={node.id} value={node.id}>
                {node.name} ({node.role})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="label">Target Node *</label>
          <select
            required
            value={formData.target}
            onChange={(e) => setFormData({ ...formData, target: e.target.value })}
            className="input"
          >
            <option value="">Select Criminal 2</option>
            {nodes.map((node) => (
              <option key={node.id} value={node.id}>
                {node.name} ({node.role})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="label">Relationship Type</label>
          <select
            value={formData.relationshipType}
            onChange={(e) => setFormData({ ...formData, relationshipType: e.target.value })}
            className="input"
          >
            <option value="Boss">Boss / Leader</option>
            <option value="Subordinate">Subordinate</option>
            <option value="Money Laundering">Money Laundering</option>
            <option value="Drug Trafficking">Drug Trafficking</option>
            <option value="Associate">Associate</option>
            <option value="Family">Family Connection</option>
            <option value="Rival">Rival Syndicate</option>
          </select>
        </div>

        <div className="form-group">
          <label className="label">Connection Strength (1-10): {formData.strength}</label>
          <input
            type="range"
            min="1"
            max="10"
            value={formData.strength}
            onChange={(e) => setFormData({ ...formData, strength: e.target.value })}
            className="input-range"
          />
        </div>

        <div className="form-group full-width">
          <label className="label">Notes / Relationship Details</label>
          <input
            type="text"
            placeholder="e.g. Verified encrypted comms & wire transfers"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="input"
          />
        </div>

        <button type="submit" className="btn btn-secondary full-width">
          + Connect Criminals
        </button>
      </form>
    </div>
  );
}
