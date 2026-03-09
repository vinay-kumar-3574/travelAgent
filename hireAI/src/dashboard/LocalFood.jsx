import React, { useState } from 'react';
import { Utensils, MapPin, Search, Star, Coffee, Info, ChevronRight, Pizza } from 'lucide-react';

export default function LocalFood() {
    const [location, setLocation] = useState('');
    const [preference, setPreference] = useState('authentic');
    const [isSearching, setIsSearching] = useState(false);
    const [results, setResults] = useState([]);

    const mockFoods = [
        {
            id: 1,
            name: 'Authentic Street Tacos',
            restaurant: 'El Caminante Food Truck',
            location: 'Downtown Square',
            price: '$',
            rating: 4.9,
            reviews: 342,
            image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=800&auto=format&fit=crop',
            tags: ['Spicy', 'Street Food', 'Quick Bite'],
            description: 'The AI highly recommends this local favorite for the most authentic Al Pastor tacos in the city.'
        },
        {
            id: 2,
            name: 'Truffle Mushroom Risotto',
            restaurant: 'La Trattoria Bella',
            location: 'Historic District',
            price: '$$$',
            rating: 4.7,
            reviews: 156,
            image: 'https://images.unsplash.com/photo-1626200419199-390aa90c2567?q=80&w=800&auto=format&fit=crop',
            tags: ['Fine Dining', 'Italian', 'Vegetarian'],
            description: 'A hidden gem known for its rich, creamy risotto made with locally foraged truffles.'
        },
        {
            id: 3,
            name: 'Matcha Souffle Pancakes',
            restaurant: 'Cloud Cafe',
            location: 'Arts District',
            price: '$$',
            rating: 4.8,
            reviews: 890,
            image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=800&auto=format&fit=crop',
            tags: ['Cafe', 'Dessert', 'Aesthetic'],
            description: 'Fluffy, jiggly pancakes infused with premium matcha. Prepare to wait in line, but it is worth it!'
        }
    ];

    const handleSearch = (e) => {
        e.preventDefault();
        setIsSearching(true);
        setTimeout(() => {
            setResults(mockFoods);
            setIsSearching(false);
        }, 1200);
    };

    return (
        <div className="max-w-[1000px] mx-auto px-8 py-12">
            <div className="mb-10 text-center">
                <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
                    <Utensils className="w-7 h-7" strokeWidth={1.5} />
                </div>
                <h1 className="text-[28px] font-bold text-gray-900 tracking-tight">AI Local Food Finder</h1>
                <p className="text-gray-500 text-sm mt-2 max-w-lg mx-auto">Discover hidden culinary gems, iconic local dishes, and must-visit restaurants curated by AI.</p>
            </div>

            {/* Search Top Bar */}
            <form onSubmit={handleSearch} className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-4 mb-10 relative z-10">
                <div className="flex-1 relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Enter city or neighborhood..."
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-[14px]"
                        required
                    />
                </div>

                <div className="md:w-56 relative">
                    <Pizza className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                        value={preference}
                        onChange={(e) => setPreference(e.target.value)}
                        className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-[14px] appearance-none cursor-pointer"
                    >
                        <option value="authentic">Authentic / Street Food</option>
                        <option value="fine_dining">Fine Dining</option>
                        <option value="vegan">Vegan / Vegetarian</option>
                        <option value="cafes">Local Cafes & Bakeries</option>
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={isSearching}
                    className="md:w-auto w-full bg-black text-white px-8 py-3.5 rounded-xl text-[14px] font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                >
                    {isSearching ? <span className="animate-spin w-4 h-4 border-2 border-white/20 border-t-white rounded-full"></span> : <Search className="w-4 h-4" />}
                    Find Food
                </button>
            </form>

            {/* Results Grid */}
            {results.length > 0 && (
                <div className="space-y-6">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-[18px] font-semibold text-gray-900 flex items-center gap-2">
                            <Star className="w-5 h-5 text-orange-500 fill-orange-500" />
                            AI Top Recommendations
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {results.map((food) => (
                            <div key={food.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col group">
                                <div className="h-48 w-full relative overflow-hidden">
                                    <img src={food.image} alt={food.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[12px] font-bold text-gray-900 flex items-center gap-1 shadow-sm">
                                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                                        {food.rating}
                                    </div>
                                    <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md text-white px-2.5 py-1 rounded-lg text-[12px] font-medium shadow-sm">
                                        {food.price}
                                    </div>
                                </div>
                                <div className="p-5 flex-1 flex flex-col">
                                    <h3 className="text-[16px] font-bold text-gray-900 leading-tight group-hover:text-orange-600 transition-colors mb-1">{food.name}</h3>
                                    <p className="text-[13px] font-medium text-gray-600 mb-2">{food.restaurant}</p>

                                    <p className="text-[13px] text-gray-400 flex items-center gap-1 mb-4">
                                        <MapPin className="w-3.5 h-3.5" />
                                        {food.location}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {food.tags.map(tag => (
                                            <span key={tag} className="bg-orange-50 text-orange-700 px-2 py-1 rounded text-[11px] font-bold border border-orange-100/50 uppercase tracking-wider">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-auto pt-4 border-t border-gray-50">
                                        <p className="text-[13px] text-gray-500 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100 italic">
                                            "{food.description}"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {!isSearching && results.length === 0 && (
                <div className="text-center py-20 px-4 mt-8 bg-gray-50/50 rounded-3xl border border-gray-100 border-dashed">
                    <Coffee className="w-12 h-12 text-gray-300 mx-auto mb-4" strokeWidth={1} />
                    <h3 className="text-[16px] font-medium text-gray-900 mb-1">Hungry for adventure?</h3>
                    <p className="text-sm text-gray-500 max-w-sm mx-auto">Enter a destination to uncover the best local flavors, street food, and highly-rated restaurants tailored to your taste.</p>
                </div>
            )}
        </div>
    );
}
