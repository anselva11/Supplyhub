"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search, TrendingUp, Users, Package, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  const stats = [
    { label: "Suppliers", value: "50,000+", icon: Users },
    { label: "Products", value: "2 Million+", icon: Package },
    { label: "SMEs", value: "150,000+", icon: TrendingUp },
    { label: "Verified Suppliers", value: "98%", icon: ShieldCheck },
  ];

  const industries = [
    "Food & Beverage", "Furniture", "Construction", 
    "Cosmetics", "Printing", "Fashion", "Agriculture", "Automotive"
  ];

  return (
    <div className="relative bg-slate-50 pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
          alt="Modern Warehouse"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center lg:items-start text-center lg:text-left">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 text-blue-300 text-sm font-semibold mb-4 border border-blue-400/30 backdrop-blur-sm">
            #1 B2B Procurement Platform in Indonesia
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 font-heading leading-tight">
            Find Trusted Manufacturers in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Minutes</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl font-light leading-relaxed">
            Compare prices, MOQ, lead time, and supplier ratings from verified suppliers across Indonesia. Helping Indonesian SMEs procure raw materials safely, transparently, and efficiently.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full max-w-md lg:max-w-none mx-auto lg:mx-0">
            <Link href="/suppliers" className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-1">
              <Search size={20} /> Find Suppliers
            </Link>
            <Link href="/become-supplier" className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-xl text-lg font-semibold transition-all backdrop-blur-sm hover:-translate-y-1">
              Become Supplier
            </Link>
            <Link href="/products" className="flex items-center justify-center gap-2 text-white hover:text-emerald-400 font-medium px-4 py-4 transition-colors group">
              Browse Products <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Animated Statistics */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="glass dark:bg-slate-900/50 p-6 rounded-2xl flex flex-col items-center lg:items-start border border-white/10 shadow-xl">
                <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="text-3xl font-bold text-white mb-1 font-heading">{stat.value}</h3>
                <p className="text-slate-300 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </motion.div>

        {/* Trusted By */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="w-full mt-16 pt-8 border-t border-white/10 text-center lg:text-left"
        >
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">Trusted by industries across Indonesia</p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-8">
            {industries.map((industry, i) => (
              <Link 
                key={i} 
                href={`/products?category=${encodeURIComponent(industry)}`}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm text-slate-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                {industry}
              </Link>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
