"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Zap, TrendingDown, Clock, MapPin, Search } from "lucide-react";

export default function AiRecommendationSection() {
  const recommendations = [
    { label: "Best Overall", value: "PT. Indo Makmur", badge: "Highest Rating", icon: Sparkles, color: "text-purple-600 bg-purple-100" },
    { label: "Lowest Price", value: "Rp 12,000 / Kg", badge: "-15% vs Avg", icon: TrendingDown, color: "text-emerald-600 bg-emerald-100" },
    { label: "Fastest Delivery", value: "2 Days", badge: "Express Available", icon: Zap, color: "text-amber-600 bg-amber-100" },
    { label: "Nearest Warehouse", value: "15 km away", badge: "Jakarta Pusat", icon: MapPin, color: "text-blue-600 bg-blue-100" },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-sm font-semibold mb-6">
              <Sparkles size={16} /> AI-Powered Sourcing
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading mb-6">
              Find the Perfect Supplier with SupplyHub AI
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Upload your requirements or describe what you need, and our advanced AI will instantly match you with the best suppliers based on your specific criteria—whether you prioritize price, speed, or quality.
            </p>

            <ul className="space-y-4 mb-10">
              {['Upload specifications via PDF or Image', 'Instant price comparison across 50,000+ suppliers', 'Predictive lead times based on historical data'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <button className="bg-slate-900 hover:bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors inline-flex items-center gap-2">
              Try AI Sourcing <ArrowRight size={20} />
            </button>
          </div>

          {/* Right Interactive Mockup */}
          <div className="order-1 lg:order-2 relative">
            {/* Decorative blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-100 to-purple-100 rounded-full blur-3xl -z-10"></div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white border border-slate-200 rounded-2xl shadow-2xl p-6"
            >
              {/* Chat Input Mockup */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <span className="font-bold">You</span>
                </div>
                <div className="flex-1">
                  <p className="text-slate-700 text-sm font-medium mb-2">
                    "I need 5 tons of Grade A robusta coffee beans delivered to Jakarta by next week. Optimize for the lowest price from verified suppliers."
                  </p>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-white border border-slate-200 rounded text-xs text-slate-500 font-medium flex items-center gap-1"><Search size={12}/> Robusta Coffee</span>
                    <span className="px-2 py-1 bg-white border border-slate-200 rounded text-xs text-slate-500 font-medium flex items-center gap-1"><MapPin size={12}/> Jakarta</span>
                  </div>
                </div>
              </div>

              {/* AI Response Mockup */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white flex-shrink-0 shadow-md">
                  <Sparkles size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-slate-700 text-sm font-medium mb-4">
                    I found 12 suppliers matching your criteria. Here are the best recommendations:
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {recommendations.map((rec, i) => {
                      const Icon = rec.icon;
                      return (
                        <div key={i} className="bg-white border border-slate-200 rounded-lg p-3 hover:border-blue-300 transition-colors cursor-pointer">
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`w-6 h-6 rounded-md flex items-center justify-center ${rec.color}`}>
                              <Icon size={12} />
                            </div>
                            <span className="text-xs font-semibold text-slate-500 uppercase">{rec.label}</span>
                          </div>
                          <div className="font-bold text-slate-900 text-sm mb-1">{rec.value}</div>
                          <div className="text-xs font-medium text-emerald-600 bg-emerald-50 inline-block px-1.5 py-0.5 rounded">{rec.badge}</div>
                        </div>
                      )
                    })}
                  </div>

                  <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 py-2.5 rounded-lg text-sm font-bold transition-colors">
                    View Detailed Comparison Table
                  </button>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
