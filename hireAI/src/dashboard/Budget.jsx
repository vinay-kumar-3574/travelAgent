import React, { useState } from 'react';
import { Wallet, PieChart as PieChartIcon, TrendingDown, Info, ChevronRight, Activity } from 'lucide-react';

export default function Budget() {
    const [totalBudget, setTotalBudget] = useState('2000');
    const [currency, setCurrency] = useState('USD');

    // Mock AI generated breakdown
    const categories = [
        { name: 'Flights & Transport', value: 800, color: 'bg-blue-500' },
        { name: 'Accommodation', value: 600, color: 'bg-indigo-500' },
        { name: 'Food & Dining', value: 350, color: 'bg-emerald-500' },
        { name: 'Activities & Tours', value: 200, color: 'bg-amber-500' },
        { name: 'Miscellaneous', value: 50, color: 'bg-gray-400' },
    ];

    return (
        <div className="max-w-[1000px] mx-auto px-8 py-12">
            <div className="mb-10 text-center">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
                    <Wallet className="w-7 h-7" strokeWidth={1.5} />
                </div>
                <h1 className="text-[28px] font-bold text-gray-900 tracking-tight">AI Smart Budget Planner</h1>
                <p className="text-gray-500 text-sm mt-2 max-w-lg mx-auto">Let our AI calculate the perfect spending limits to ensure you get the most out of every dollar on your trip.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Configuration Panel */}
                <div className="lg:col-span-4 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col h-fit">
                    <h3 className="text-[16px] font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-emerald-500" /> Let's run the numbers
                    </h3>

                    <div className="space-y-6">
                        <div>
                            <label className="text-[13px] font-medium text-gray-700 block mb-2">Total Trip Budget</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-gray-500">{currency === 'USD' ? '$' : '€'}</span>
                                <input
                                    type="number"
                                    value={totalBudget}
                                    onChange={(e) => setTotalBudget(e.target.value)}
                                    className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-semibold"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-[13px] font-medium text-gray-700 block mb-2">Currency</label>
                            <select
                                value={currency}
                                onChange={(e) => setCurrency(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all appearance-none cursor-pointer text-sm font-medium"
                            >
                                <option value="USD">USD - US Dollar</option>
                                <option value="EUR">EUR - Euro</option>
                                <option value="GBP">GBP - British Pound</option>
                            </select>
                        </div>

                        <button className="w-full bg-emerald-500 text-white py-3.5 rounded-xl text-sm font-medium hover:bg-emerald-600 transition-colors shadow-sm flex items-center justify-center gap-2 mt-4">
                            Recalculate AI Split
                            <TrendingDown className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Data Visualization Panel */}
                <div className="lg:col-span-8 bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-[18px] font-bold text-gray-900">Optimal Spending Breakdown</h3>
                            <p className="text-[13px] text-gray-500 mt-1">AI recommendation for a balanced, stress-free trip.</p>
                        </div>
                        <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center">
                            <PieChartIcon className="w-5 h-5 text-gray-400" />
                        </div>
                    </div>

                    {/* Progress Bar Visualization */}
                    <div className="w-full h-8 bg-gray-100 rounded-full overflow-hidden flex shadow-inner mb-6">
                        {categories.map((cat, idx) => (
                            <div
                                key={idx}
                                className={`${cat.color} h-full transition-all duration-1000`}
                                style={{ width: `${(cat.value / totalBudget) * 100}%` }}
                                title={cat.name}
                            />
                        ))}
                    </div>

                    {/* Detailed List */}
                    <div className="space-y-4">
                        {categories.map((cat, idx) => {
                            const percentage = ((cat.value / totalBudget) * 100).toFixed(0);
                            return (
                                <div key={idx} className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 cursor-pointer group">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-3 h-3 rounded-full ${cat.color} shadow-sm`}></div>
                                        <div>
                                            <p className="text-[14px] font-semibold text-gray-900 leading-tight">{cat.name}</p>
                                            <p className="text-[12px] text-gray-500 mt-0.5">{percentage}% of total budget</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <span className="text-[16px] font-bold text-gray-900">
                                            {currency === 'USD' ? '$' : '€'}{cat.value.toLocaleString()}
                                        </span>
                                        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-500 transition-colors" />
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    <div className="mt-8 bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100 flex gap-4">
                        <Info className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-[13px] text-emerald-900 font-medium mb-1">AI Cost Saving Tip</p>
                            <p className="text-[13px] text-emerald-700/80 leading-relaxed">Consider shifting 5% from Accommodation to Activities. Booking a 3-star hotel instead of 4-star unlocks enough budget for 2 premium guided tours in your selected destination.</p>
                        </div>
                    </div>

                </div>
            </div>
        </div >
    );
}
