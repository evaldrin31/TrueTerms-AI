const Incident = require('../models/Incident');
const Ambulance = require('../models/Ambulance');

// Create a new incident (accident report)
exports.createIncident = async (req, res) => {
  const { coordinates, severity, description } = req.body; // coordinates: [lng, lat]
  try {
    const incident = new Incident({
      location: { coordinates },
      severity,
      description
    });
    await incident.save();
    res.json({ incident });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Dispatch nearest available ambulance to incident
exports.dispatchAmbulance = async (req, res) => {
  const { incidentId } = req.params;
  try {
    const incident = await Incident.findById(incidentId);
    if (!incident) return res.status(404).json({ msg: 'Incident not found' });

    // Find nearest available ambulance using geospatial query
    const nearest = await Ambulance.findOne({
      status: 'available',
      currentLocation: {
        $near: {
          $geometry: incident.location,
          $maxDistance: 50000 // 50km radius
        }
      }
    });

    if (!nearest) {
      return res.status(404).json({ msg: 'No available ambulance found' });
    }

    // Update ambulance and incident
    nearest.status = 'enroute';
    nearest.assignedIncident = incident._id;
    await nearest.save();

    incident.status = 'dispatched';
    incident.assignedAmbulance = nearest._id;
    await incident.save();

    // Emit real-time update via socket.io (assuming io is attached to req.app)
    const io = req.app.get('io');
    if (io) {
      io.emit('dispatch', { incidentId, ambulanceId: nearest._id });
    }

    res.json({ incident, ambulance: nearest });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
