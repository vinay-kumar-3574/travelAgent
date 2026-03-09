export default function Features() {
    return (
        <section id="features" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-medium text-gray-900 tracking-tight sm:text-4xl">
                    Everything you need for your next adventure
                </h2>
                <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                    WanderAI analyzes your preferences and instantly crafts the perfect personalized itinerary.
                </p>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Feature 1 */}
                    <div className="bg-[#fcfcfc] border border-gray-100 p-8 rounded-2xl flex flex-col items-start text-left">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <h3 className="text-xl font-medium text-gray-900 mb-2">Smart Itineraries</h3>
                        <p className="text-gray-600">AI-generated daily plans based on your interests, budget, and travel style.</p>
                    </div>

                    {/* Feature 2 */}
                    <div className="bg-[#fcfcfc] border border-gray-100 p-8 rounded-2xl flex flex-col items-start text-left">
                        <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center mb-6">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                        </div>
                        <h3 className="text-xl font-medium text-gray-900 mb-2">Group Sync</h3>
                        <p className="text-gray-600">Invite friends to co-plan trips with shared itineraries and editable packing lists.</p>
                    </div>

                    {/* Feature 3 */}
                    <div className="bg-[#fcfcfc] border border-gray-100 p-8 rounded-2xl flex flex-col items-start text-left">
                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        </div>
                        <h3 className="text-xl font-medium text-gray-900 mb-2">Destination Explorer</h3>
                        <p className="text-gray-600">Search landmarks, hotels, and attractions on an interactive map view.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
