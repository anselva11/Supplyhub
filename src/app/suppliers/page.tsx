"use client";

import { motion } from "framer-motion";
import { Search, MapPin, Star, ShieldCheck } from "lucide-react";

export default function SuppliersPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-heading mb-6"
          >
            Find Trusted Suppliers
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10"
          >
            Connect with verified manufacturers and wholesalers globally to source the best products for your business.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto bg-white rounded-2xl p-2 shadow-xl flex flex-col md:flex-row gap-2"
          >
            <div className="flex-1 flex items-center bg-slate-50 rounded-xl px-4 py-3">
              <Search className="text-slate-400 mr-3" size={24} />
              <input type="text" placeholder="What are you looking for?" className="bg-transparent border-none outline-none w-full text-slate-800 placeholder-slate-400" />
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap">
              Search Suppliers
            </button>
          </motion.div>
        </div>
      </div>

      {/* Placeholder Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 bg-slate-100 rounded-xl mb-4 flex items-center justify-center">
                <ShieldCheck className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Verified Supplier {i}</h3>
              <p className="text-slate-500 text-sm mb-4">Premium manufacturer of high-quality industrial components and materials.</p>
              <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
                <span className="flex items-center gap-1"><MapPin size={14} /> Jakarta, ID</span>
                <span className="flex items-center gap-1 text-amber-500"><Star size={14} fill="currentColor" /> 4.9</span>
              </div>
              <button className="w-full py-2 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                View Profile
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
