const mongoose = require('mongoose');

const IncidentSchema = new mongoose.Schema({
  reportedAt: { type: Date, default: Date.now },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [lng, lat]
  },
  severity: { type: String, enum: ['minor', 'major', 'critical'], default: 'minor' },
  status: { type: String, enum: ['pending', 'dispatched', 'resolved'], default: 'pending' },
  assignedAmbulance: { type: mongoose.Schema.Types.ObjectId, ref: 'Ambulance' },
  description: String
});

IncidentSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Incident', IncidentSchema);
