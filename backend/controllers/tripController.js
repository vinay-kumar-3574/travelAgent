const Trip = require('../models/Trip');

// Create Trip
exports.createTrip = async (req, res) => {
    try {
        if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

        const newTrip = await Trip.create({
            userId: req.user.id || req.user.uid,
            ...req.body
        });
        res.status(201).json({ message: 'Trip created successfully', trip: newTrip });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error creating trip' });
    }
};

// Get All User Trips
exports.getUserTrips = async (req, res) => {
    try {
        if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

        const trips = await Trip.findByUserId(req.user.id || req.user.uid);
        res.status(200).json({ trips });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error fetching trips' });
    }
};

// Get Trip by Id
exports.getTripById = async (req, res) => {
    try {
        const { id } = req.params;
        const trip = await Trip.findById(id);
        if (!trip) return res.status(404).json({ error: 'Trip not found' });

        // ensure ownership
        const userId = req.user?.id || req.user?.uid;
        if (trip.userId !== userId) return res.status(403).json({ error: 'Forbidden' });

        res.status(200).json({ trip });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error fetching trip' });
    }
};

// Update Trip
exports.updateTrip = async (req, res) => {
    try {
        const { id } = req.params;
        const trip = await Trip.findById(id);
        if (!trip) return res.status(404).json({ error: 'Trip not found' });

        // ensure ownership
        const userId = req.user?.id || req.user?.uid;
        if (trip.userId !== userId) return res.status(403).json({ error: 'Forbidden' });

        const updatedTrip = await Trip.updateById(id, req.body);
        res.status(200).json({ message: 'Trip updated successfully', trip: updatedTrip });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error updating trip' });
    }
};

// Delete Trip
exports.deleteTrip = async (req, res) => {
    try {
        const { id } = req.params;
        const trip = await Trip.findById(id);
        if (!trip) return res.status(404).json({ error: 'Trip not found' });

        // ensure ownership
        const userId = req.user?.id || req.user?.uid;
        if (trip.userId !== userId) return res.status(403).json({ error: 'Forbidden' });

        await Trip.deleteById(id);
        res.status(200).json({ message: 'Trip deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error deleting trip' });
    }
};
