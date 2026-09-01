const mongoose = require('mongoose');

const CriminalNodeSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  alias: { type: String, default: '' },
  role: { type: String, default: 'Member' },
  riskLevel: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
  status: { type: String, enum: ['Active', 'Under Surveillance', 'In Custody', 'Wanted'], default: 'Active' },
  location: { type: String, default: 'Unknown' },
  notes: { type: String, default: '' },
  isSuspicious: { type: Boolean, default: false },
  cluster: { type: Number, default: 0 },
  degreeCentrality: { type: Number, default: 0 },
  betweennessCentrality: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('CriminalNode', CriminalNodeSchema);
