import React, { useState, useEffect } from 'react';
import { Plus, Map, Calendar, Users, MapPin, ChevronRight, Navigation, Star } from 'lucide-react';
import { tripsAPI } from '../services/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function Trips() {
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchTrips = async () => {
            try {
                const data = await tripsAPI.getUserTrips();
                setTrips(data.trips);
            } catch (err) {
                console.error("Failed to fetch trips:", err);
                toast.error("Failed to load your trips.");
            } finally {
                setLoading(false);
            }
        };
        fetchTrips();
    }, []);

    return (
        <div className="max-w-[1000px] mx-auto px-8 py-12">
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h1 className="text-[28px] font-bold text-gray-900 tracking-tight">My Trips</h1>
                    <p className="text-gray-500 text-sm mt-1">Manage all your upcoming adventures and past travels.</p>
                </div>
                <button onClick={() => navigate('/plan')} className="bg-black text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 shadow-sm">
                    <Plus className="w-4 h-4" />
                    Create New Trip
                </button>
            </div>

            {/* Upcoming Trips Grid */}
            <div className="mb-12">
                <h2 className="text-[18px] font-semibold text-gray-900 mb-5">Upcoming Trips</h2>
                {loading ? (
                    <div className="flex items-center justify-center p-12">
                        <span className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"></span>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {trips.map((trip) => (
                            <div key={trip.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer group flex flex-col">
                                {/* Trip Image */}
                                <div className="h-44 w-full relative overflow-hidden bg-gray-100">
                                    <img src={trip.image} alt={trip.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-3 left-3">
                                        <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-bold text-black uppercase tracking-wider">
                                            {trip.status}
                                        </span>
                                    </div>
                                </div>

                                {/* Trip Details */}
                                <div className="p-5 flex-1 flex flex-col">
                                    <h3 className="text-[18px] font-bold text-gray-900 mb-1 leading-tight group-hover:text-blue-600 transition-colors cursor-pointer">{trip.title}</h3>

                                    <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-4 mt-2">
                                        <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                                        <span className="truncate">{trip.destination}</span>
                                    </div>

                                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                                        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {trip.date}
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                                            <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Empty State / Create Box */}
                        <div onClick={() => navigate('/plan')} className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-8 hover:bg-gray-100 hover:border-gray-300 transition-all cursor-pointer min-h-[300px]">
                            <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 text-gray-400">
                                <Plus className="w-6 h-6" />
                            </div>
                            <h3 className="text-[16px] font-semibold text-gray-900">Plan a new trip</h3>
                            <p className="text-sm text-gray-500 text-center mt-1">Use our AI to generate a custom itinerary in seconds.</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Places to Visit Section */}
            <div className="mb-12">
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-[18px] font-semibold text-gray-900">Places to Visit in Your Trips</h2>
                    <button className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">View All Map</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[
                        { name: "Eiffel Tower", location: "Paris, France", img: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=800&auto=format&fit=crop", type: "Landmark", rating: 4.9 },
                        { name: "Fushimi Inari Taisha", location: "Kyoto, Japan", img: "https://images.unsplash.com/photo-1476158085676-e67f57e4be62?q=80&w=800&auto=format&fit=crop", type: "Culture", rating: 4.8 },
                        { name: "Louvre Museum", location: "Paris, France", img: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800&auto=format&fit=crop", type: "Museum", rating: 4.7 },
                        { name: "Arashiyama Bamboo Grove", location: "Kyoto, Japan", img: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=800&auto=format&fit=crop", type: "Nature", rating: 4.8 },
                    ].map((place, idx) => (
                        <div key={idx} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all cursor-pointer group flex flex-col">
                            <div className="h-32 w-full relative overflow-hidden bg-gray-100">
                                <img src={place.img} alt={place.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-[10px] font-bold text-black flex items-center gap-1">
                                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> {place.rating}
                                </div>
                            </div>
                            <div className="p-4 flex flex-col flex-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500 mb-1">{place.type}</span>
                                <h3 className="text-[15px] font-bold text-gray-900 mb-1 leading-tight group-hover:text-blue-600 transition-colors">{place.name}</h3>
                                <div className="flex items-center gap-1.5 text-[12px] text-gray-500 mt-auto pt-2">
                                    <MapPin className="w-3.5 h-3.5 shrink-0 text-gray-400" />
                                    <span className="truncate">{place.location}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Past Trips Section */}
            <div>
                <h2 className="text-[18px] font-semibold text-gray-900 mb-5">Past Trips</h2>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center flex flex-col items-center">
                    <Map className="w-12 h-12 text-gray-300 mb-4" strokeWidth={1.2} />
                    <h3 className="text-[16px] font-medium text-gray-900">No past trips yet</h3>
                    <p className="text-gray-500 text-sm mt-1 max-w-sm">When you complete your travels, they will appear here so you can revisit your memories.</p>
                </div>
            </div>

        </div>
    );
}
