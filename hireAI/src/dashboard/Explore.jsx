import React, { useState } from 'react';
import { Search, MapPin, Compass, Sparkles } from 'lucide-react';

export default function Explore() {
    const destinations = [
        {
            id: 1,
            title: 'Tuscany, Italy',
            type: 'Wine & Countryside',
            image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800&auto=format&fit=crop',
            saves: 12.4
        },
        {
            id: 2,
            title: 'Bali, Indonesia',
            type: 'Beaches & Retreats',
            image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop',
            saves: 45.2
        },
        {
            id: 3,
            title: 'Swiss Alps',
            type: 'Mountains & Skiing',
            image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=800&auto=format&fit=crop',
            saves: 8.9
        },
        {
            id: 4,
            title: 'Kyoto, Japan',
            type: 'Culture & Temples',
            image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
            saves: 21.1
        },
        {
            id: 5,
            title: 'Santorini, Greece',
            type: 'Islands & Architecture',
            image: 'https://images.unsplash.com/photo-1570077188670-e3a41fe5be72?q=80&w=800&auto=format&fit=crop',
            saves: 33.7
        },
        {
            id: 6,
            title: 'Patagonia, Chile',
            type: 'Adventure & Hiking',
            image: 'https://images.unsplash.com/photo-1518182170546-076616fdcd80?q=80&w=800&auto=format&fit=crop',
            saves: 5.4
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-8 py-10 h-full flex flex-col">

            {/* Header section with AI Search */}
            <div className="bg-[#FAFAF9] rounded-3xl p-10 mb-8 border border-gray-100 flex flex-col items-center justify-center text-center relative overflow-hidden">
                {/* Decorative gradients */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-1/2 translate-y-1/2" />

                <h1 className="text-[36px] font-bold text-gray-900 tracking-tight mb-4 relative z-10 w-full max-w-xl">
                    Where to next?
                </h1>
                <p className="text-gray-500 mb-8 relative z-10">Describe your dream destination and let AI find it for you.</p>

                <div className="relative w-full max-w-2xl z-10 shadow-lg group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Sparkles className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    <input
                        type="text"
                        placeholder="e.g. A quiet beach town in Europe with cheap seafood..."
                        className="w-full pl-12 pr-32 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-[15px] shadow-sm"
                    />
                    <div className="absolute inset-y-0 right-2 flex items-center">
                        <button className="bg-black text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors">
                            Discover
                        </button>
                    </div>
                </div>
            </div>

            {/* Trending Section */}
            <div>
                <div className="flex items-center gap-2 mb-6">
                    <Compass className="w-5 h-5 text-gray-900" />
                    <h2 className="text-[20px] font-bold text-gray-900 tracking-tight">Trending Destinations</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
                    {destinations.map((dest) => (
                        <div key={dest.id} className="relative group cursor-pointer overflow-hidden rounded-2xl">
                            <div className="aspect-[4/3] w-full bg-gray-200">
                                <img
                                    src={dest.image}
                                    alt={dest.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                    loading="lazy"
                                />
                            </div>

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 w-full p-6 text-white text-left">
                                <p className="text-xs font-bold tracking-widest uppercase mb-1.5 text-white/80">{dest.type}</p>
                                <div className="flex items-center justify-between">
                                    <h3 className="text-[22px] font-bold leading-tight">{dest.title}</h3>
                                    <div className="flex items-center gap-1 text-sm font-medium bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg">
                                        <MapPin className="w-3.5 h-3.5" />
                                        {dest.saves}k
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}
