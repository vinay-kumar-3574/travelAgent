const express = require('express');
const {
    createTrip,
    getUserTrips,
    getTripById,
    updateTrip,
    deleteTrip
} = require('../controllers/tripController');
const { isAuthenticated } = require('../middlewares/auth');

const router = express.Router();

// Apply authentication middleware to all trip routes
router.use(isAuthenticated);

// Create a new trip
router.post('/', createTrip);

// Get all trips for the authenticated user
router.get('/', getUserTrips);

// Get a specific trip by ID
router.get('/:id', getTripById);

// Update a specific trip by ID
router.put('/:id', updateTrip);

// Delete a specific trip by ID
router.delete('/:id', deleteTrip);

module.exports = router;
