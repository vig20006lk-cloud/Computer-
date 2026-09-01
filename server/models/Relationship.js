const mongoose = require('mongoose');

const RelationshipSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  source: { type: String, required: true },
  target: { type: String, required: true },
  relationshipType: {
    type: String,
    enum: ['Associate', 'Subordinate', 'Money Laundering', 'Drug Trafficking', 'Family', 'Rival', 'Boss'],
    default: 'Associate'
  },
  strength: { type: Number, min: 1, max: 10, default: 5 },
  notes: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Relationship', RelationshipSchema);
