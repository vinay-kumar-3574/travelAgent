import React, { useState } from 'react';
import { Building, MapPin, Search, Star, DollarSign, Filter, ChevronRight } from 'lucide-react';

export default function Hotels() {
    const [place, setPlace] = useState('');
    const [budget, setBudget] = useState('moderate');
    const [isSearching, setIsSearching] = useState(false);
    const [results, setResults] = useState([]);

    const mockHotels = [
        {
            id: 1,
            name: 'Grand Horizon Resort',
            location: 'Downtown Area',
            price: '$120/night',
            rating: 4.8,
            reviews: 124,
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
            tags: ['Free Breakfast', 'Pool']
        },
        {
            id: 2,
            name: 'Urban Boutique Hotel',
            location: 'City Center',
            price: '$85/night',
            rating: 4.5,
            reviews: 89,
            image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop',
            tags: ['City View', 'Gym']
        },
        {
            id: 3,
            name: 'Cozy Stay Inn',
            location: 'Suburbs',
            price: '$45/night',
            rating: 4.1,
            reviews: 210,
            image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=800&auto=format&fit=crop',
            tags: ['Free WiFi', 'Parking']
        }
    ];

    const handleSearch = (e) => {
        e.preventDefault();
        setIsSearching(true);
        setTimeout(() => {
            setResults(mockHotels);
            setIsSearching(false);
        }, 1000);
    };

    return (
        <div className="max-w-[1000px] mx-auto px-8 py-12">
            <div className="mb-10 text-center">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
                    <Building className="w-7 h-7" strokeWidth={1.5} />
                </div>
                <h1 className="text-[28px] font-bold text-gray-900 tracking-tight">Hotel Recommendations</h1>
                <p className="text-gray-500 text-sm mt-2 max-w-lg mx-auto">Find the perfect place to stay based on your destination and budget preferences.</p>
            </div>

            {/* Search Top Bar */}
            <form onSubmit={handleSearch} className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-4 mb-10 relative z-10">
                <div className="flex-1 relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Where do you want to stay?"
                        value={place}
                        onChange={(e) => setPlace(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-[14px]"
                        required
                    />
                </div>

                <div className="md:w-48 relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-[14px] appearance-none cursor-pointer"
                    >
                        <option value="cheap">Budget (Low)</option>
                        <option value="moderate">Moderate</option>
                        <option value="luxury">Luxury (High)</option>
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={isSearching}
                    className="md:w-auto w-full bg-black text-white px-8 py-3.5 rounded-xl text-[14px] font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                >
                    {isSearching ? <span className="animate-spin w-4 h-4 border-2 border-white/20 border-t-white rounded-full"></span> : <Search className="w-4 h-4" />}
                    Search Hotels
                </button>
            </form>

            {/* Results Grid */}
            {results.length > 0 && (
                <div>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-[18px] font-semibold text-gray-900">Top Picks for You</h2>
                        <button className="text-sm font-medium text-gray-500 flex items-center gap-1 hover:text-black transition-colors">
                            <Filter className="w-4 h-4" /> Filters
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {results.map((hotel) => (
                            <div key={hotel.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col">
                                <div className="h-48 w-full relative overflow-hidden">
                                    <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[12px] font-bold text-gray-900 flex items-center gap-1 shadow-sm">
                                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                                        {hotel.rating}
                                    </div>
                                </div>
                                <div className="p-5 flex-1 flex flex-col">
                                    <h3 className="text-[16px] font-bold text-gray-900 mb-1 leading-tight group-hover:text-blue-600 transition-colors">{hotel.name}</h3>
                                    <p className="text-[13px] text-gray-500 flex items-center gap-1 mb-4">
                                        <MapPin className="w-3.5 h-3.5" />
                                        {hotel.location}
                                    </p>

                                    <div className="flex gap-2 mb-4">
                                        {hotel.tags.map(tag => (
                                            <span key={tag} className="bg-gray-50 px-2 py-1 rounded text-[11px] font-medium text-gray-600 border border-gray-100">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                                        <div>
                                            <span className="text-[18px] font-bold text-gray-900">{hotel.price}</span>
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                                            <ChevronRight className="w-4 h-4 text-blue-500 group-hover:text-white transition-colors" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {!isSearching && results.length === 0 && (
                <div className="text-center py-20 px-4 mt-8 bg-gray-50/50 rounded-3xl border border-gray-100 border-dashed">
                    <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" strokeWidth={1} />
                    <h3 className="text-[16px] font-medium text-gray-900 mb-1">Ready to explore?</h3>
                    <p className="text-sm text-gray-500 max-w-sm mx-auto">Enter your destination and budget above to see AI-curated hotel recommendations perfectly tailored for you.</p>
                </div>
            )}
        </div>
    );
}
