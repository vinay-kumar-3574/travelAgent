import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav
            className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-[50px] py-[34px] bg-transparent"
            style={{ fontFamily: '"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif' }}
        >
            {/* Logo */}
            <div className="flex items-center gap-[10px] cursor-pointer" onClick={() => window.location.href = '/'}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm-1 14.5v-9h2v9h-2Zm1-11c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1Z" fill="#000000" />
                </svg>
                <span className="text-[22px] font-[400] tracking-[-0.02em] text-[#000000]">
                    WanderAI
                </span>
            </div>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-[32px] text-[#111111] font-[400] text-[15.5px]">
                <a href="#destinations" className="hover:opacity-60 transition-opacity">Destinations</a>
                <a href="#features" className="hover:opacity-60 transition-opacity">Planner</a>
                <a href="#recommendations" className="hover:opacity-60 transition-opacity">AI Picks</a>
                <a href="#community" className="hover:opacity-60 transition-opacity">Community</a>
                <Link to="/login" className="hover:opacity-60 transition-opacity ml-[10px]">Log in</Link>
            </div>
        </nav>
    );
}
