import React, { useState, useRef, useEffect } from 'react';
import { MapPin, ArrowRight, PlaneTakeoff, Loader2, Send, Bot, User, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Autocomplete from 'react-google-autocomplete';
import { tripsAPI } from '../services/api';

export default function TripPlanner() {
    const navigate = useNavigate();

    // States
    const [step, setStep] = useState('location'); // 'location' or 'chat'
    const [source, setSource] = useState('');
    const [destination, setDestination] = useState('');

    // Chat States
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [chatStage, setChatStage] = useState(0);
    // 0: Asking members, 1: Return/Explore, 2: Transport, 3: Finished

    // Captured Data
    const [members, setMembers] = useState('');
    const [tripType, setTripType] = useState('');
    const [transport, setTransport] = useState('');

    const messagesEndRef = useRef(null);

    // Scroll to bottom of chat
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const handleLocationSubmit = (e) => {
        e.preventDefault();
        if (!source || !destination) {
            toast.error("Please enter both source and destination cities.");
            return;
        }

        // Transition to Chat step
        setStep('chat');

        // Initial AI Message
        setIsTyping(true);
        setTimeout(() => {
            setMessages([{
                id: 1,
                sender: 'ai',
                text: `Awesome! Traveling from ${source} to ${destination} sounds exciting! 🌍 Let's personalize your trip. First, how many members are traveling?`
            }]);
            setIsTyping(false);
        }, 1200);
    };

    const handleChatSubmit = (e) => {
        e.preventDefault();
        if (!inputValue.trim() || chatStage >= 3) return;

        const userMsg = inputValue.trim();
        setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: userMsg }]);
        setInputValue('');
        setIsTyping(true);

        // AI Logic Mock
        setTimeout(async () => {
            let nextAiMsg = '';

            if (chatStage === 0) {
                // Answering members
                setMembers(userMsg);
                nextAiMsg = `Got it, ${userMsg} travelers! 🧑‍🤝‍🧑 Are you looking to book a straight return trip, or do you want to explore multiple cities along the way?`;
                setChatStage(1);
            }
            else if (chatStage === 1) {
                // Answering trip type
                setTripType(userMsg);
                nextAiMsg = `Okay, making note of that. And what mode of transport do you prefer? (Flight, Train, Bus, Car?) ✈️🚆🚌🚗`;
                setChatStage(2);
            }
            else if (chatStage === 2) {
                // Answering transport
                setTransport(userMsg);
                nextAiMsg = `Perfect! Give me a second while I analyze data, save your trip, and build your custom travel dashboard... ✨`;
                setChatStage(3);

                try {
                    // Create the trip in backend
                    await tripsAPI.createTrip({
                        title: `Trip to ${destination}`,
                        source,
                        destination,
                        members: userMsg, // using userMsg as transport wasn't set immediately due to async state
                        transportFlow: `${members} travelers, ${tripType}, ${userMsg}`,
                        status: 'upcoming',
                        budget: 2000, // mock default
                        currency: 'USD',
                        duration: '7 Days',
                        date: 'TBD',
                        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
                        placesToVisit: []
                    });

                    setTimeout(() => {
                        toast.success("Dashboard successfully generated! 🚀");
                        navigate('/dashboard');
                    }, 1500);
                } catch (err) {
                    console.error(err);
                    toast.error("Failed to save your trip, but proceeding anyway...");
                    setTimeout(() => navigate('/dashboard'), 1500);
                }
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: nextAiMsg }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#FAFAF9] flex items-center justify-center p-4 sm:p-8 selection:bg-black selection:text-white">
            <div className="w-full max-w-[640px] bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 overflow-hidden relative min-h-[500px] flex flex-col">

                {/* Visual Background Patterns */}
                <div className="absolute top-0 right-0 p-12 opacity-40 pointer-events-none">
                    <div className="w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-12 -translate-y-12"></div>
                </div>

                {/* --- LOCATION STEP --- */}
                {step === 'location' && (
                    <div className="p-8 sm:p-12 relative z-10 flex-1 flex flex-col justify-center">
                        <div className="mb-8 text-center">
                            <div className="w-14 h-14 bg-black text-white rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-black/20">
                                <PlaneTakeoff className="w-7 h-7" strokeWidth={1.5} />
                            </div>
                            <h1 className="text-[32px] font-bold text-gray-900 tracking-tight leading-tight">Where are you going?</h1>
                            <p className="text-gray-500 mt-2 text-[15px]">Select your starting point and your dream destination.</p>
                        </div>

                        <form onSubmit={handleLocationSubmit} className="space-y-6">

                            <div className="space-y-4 relative z-50">
                                {/* From Input (Powered by Google Autocomplete) */}
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <MapPin className="w-5 h-5 text-gray-400" />
                                    </div>
                                    <Autocomplete
                                        apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
                                        onPlaceSelected={(place) => setSource(place.formatted_address || place.name)}
                                        defaultValue={source}
                                        onChange={(e) => setSource(e.target.value)}
                                        placeholder="Leaving from... (e.g. New York)"
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-[15px] font-medium placeholder:font-normal"
                                        required
                                    />
                                </div>

                                {/* To Input (Powered by Google Autocomplete) */}
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <MapPin className="w-5 h-5 text-blue-500" />
                                    </div>
                                    <Autocomplete
                                        apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
                                        onPlaceSelected={(place) => setDestination(place.formatted_address || place.name)}
                                        defaultValue={destination}
                                        onChange={(e) => setDestination(e.target.value)}
                                        placeholder="Going to... (e.g. Tokyo)"
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-[15px] font-medium placeholder:font-normal"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-black text-white py-4 rounded-2xl font-semibold text-[15px] hover:bg-gray-900 transition-colors flex items-center justify-center gap-2 shadow-sm"
                            >
                                Continue planning
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                )}


                {/* --- CHAT STEP --- */}
                {step === 'chat' && (
                    <div className="flex-1 flex flex-col h-full bg-gray-50/50 relative z-10">
                        {/* Header */}
                        <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center border border-blue-100 shrink-0">
                                <Sparkles className="w-5 h-5 text-blue-500" />
                            </div>
                            <div>
                                <h2 className="font-semibold text-gray-900 text-[15px]">Wander AI Agent</h2>
                                <p className="text-[12px] text-gray-500">Planning your trip to {destination}</p>
                            </div>
                        </div>

                        {/* Chat Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>

                                    {/* Avatar */}
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${msg.sender === 'user' ? 'bg-black text-white border-black' : 'bg-white text-blue-600 border-gray-200 shadow-sm'}`}>
                                        {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                                    </div>

                                    {/* Bubble */}
                                    <div className={`max-w-[75%] px-4 py-3 text-[14.5px] leading-relaxed relative ${msg.sender === 'user'
                                        ? 'bg-black text-white rounded-2xl rounded-tr-sm'
                                        : 'bg-white text-gray-800 border border-gray-200 shadow-sm rounded-2xl rounded-tl-sm'
                                        }`}>
                                        {msg.text}
                                    </div>

                                </div>
                            ))}

                            {/* Typing Indicator */}
                            {isTyping && (
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-white text-blue-600 border border-gray-200 shadow-sm flex items-center justify-center shrink-0">
                                        <Bot className="w-4 h-4" />
                                    </div>
                                    <div className="bg-white border border-gray-200 shadow-sm rounded-2xl rounded-tl-sm px-4 py-4 flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Message Input Area */}
                        <div className="bg-white border-t border-gray-100 p-4">
                            <form onSubmit={handleChatSubmit} className="relative flex items-center">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    disabled={isTyping || chatStage >= 3}
                                    placeholder={chatStage >= 3 ? "Building dashboard..." : "Type your answer..."}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-full pl-5 pr-14 py-3.5 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all text-[15px] disabled:opacity-50 disabled:bg-gray-100"
                                />
                                <button
                                    type="submit"
                                    disabled={!inputValue.trim() || isTyping || chatStage >= 3}
                                    className="absolute right-2 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 disabled:opacity-50 disabled:hover:bg-black transition-colors"
                                >
                                    {chatStage >= 3 ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 -ml-0.5" />}
                                </button>
                            </form>
                            <p className="text-[11px] text-gray-400 text-center mt-3 font-medium">Responses are processed securely by AI</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
