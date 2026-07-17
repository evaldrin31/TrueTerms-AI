const mongoose = require('mongoose');

const AmbulanceSchema = new mongoose.Schema({
  identifier: { type: String, required: true, unique: true }, // e.g., plate number
  driverName: String,
  currentLocation: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] } // [lng, lat]
  },
  status: { type: String, enum: ['available', 'enroute', 'busy'], default: 'available' },
  assignedIncident: { type: mongoose.Schema.Types.ObjectId, ref: 'Incident' }
});

AmbulanceSchema.index({ currentLocation: '2dsphere' });

module.exports = mongoose.model('Ambulance', AmbulanceSchema);
