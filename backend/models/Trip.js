const { db } = require('../config/firebase');

const TRIPS_COLLECTION = 'trips';

const Trip = {
    async create(tripData) {
        const data = {
            ...tripData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        const ref = await db.collection(TRIPS_COLLECTION).add(data);
        return { id: ref.id, ...data };
    },

    async findById(id) {
        const doc = await db.collection(TRIPS_COLLECTION).doc(id).get();
        if (!doc.exists) return null;
        return { id: doc.id, ...doc.data() };
    },

    async findByUserId(userId) {
        const snapshot = await db
            .collection(TRIPS_COLLECTION)
            .where('userId', '==', userId)
            .get();

        if (snapshot.empty) return [];
        const trips = [];
        snapshot.forEach((doc) => {
            trips.push({ id: doc.id, ...doc.data() });
        });
        return trips;
    },

    async updateById(id, updateData) {
        const ref = db.collection(TRIPS_COLLECTION).doc(id);
        await ref.update({
            ...updateData,
            updatedAt: new Date().toISOString(),
        });
        const updated = await ref.get();
        return { id: updated.id, ...updated.data() };
    },

    async deleteById(id) {
        await db.collection(TRIPS_COLLECTION).doc(id).delete();
    },
};

module.exports = Trip;
