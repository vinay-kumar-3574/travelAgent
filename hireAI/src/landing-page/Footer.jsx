export default function Footer() {
    return (
        <footer className="bg-gray-50 border-t border-gray-100 py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center">
                <div className="flex items-center gap-2 mb-8">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm-1 14.5v-9h2v9h-2Zm1-11c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1Z" fill="#000000" />
                    </svg>
                    <span className="text-2xl font-semibold tracking-tight text-gray-900">WanderAI</span>
                </div>
                <p className="text-gray-500 text-sm mb-6 max-w-lg text-center">
                    The intelligent layer on top of your travel planning. Generate tailored itineraries, discover places, and plan seamlessly with your friends.
                </p>
                <div className="flex gap-6 text-sm text-gray-500">
                    <a href="#" className="hover:text-gray-900">Privacy Policy</a>
                    <a href="#" className="hover:text-gray-900">Terms of Service</a>
                    <a href="#" className="hover:text-gray-900">Changelog</a>
                </div>
                <p className="mt-12 text-sm text-gray-400">© {new Date().getFullYear()} WanderAI Inc. All rights reserved.</p>
            </div>
        </footer>
    );
}
