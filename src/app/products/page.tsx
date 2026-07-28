"use client";

import { motion } from "framer-motion";
import { Search, Filter, ShoppingBag } from "lucide-react";

export default function ProductsPage() {
  const categories = ["Electronics", "Machinery", "Apparel", "Packaging", "Raw Materials", "Automotive"];
  
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold font-heading text-slate-900 mb-2">Browse Products</h1>
            <p className="text-slate-500 text-lg">Discover millions of products from verified suppliers.</p>
          </div>
          <div className="w-full md:w-auto flex gap-2">
            <div className="relative flex-1 md:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search size={18} />
              </div>
              <input type="text" placeholder="Search products..." className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors font-medium">
              <Filter size={18} /> Filters
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto pb-4 mb-8 gap-3 hide-scrollbar">
          {categories.map((cat, index) => (
            <button key={index} className="px-5 py-2 bg-white border border-slate-200 rounded-full text-slate-700 font-medium hover:border-blue-600 hover:text-blue-600 transition-colors whitespace-nowrap">
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 5) * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-all group"
            >
              <div className="aspect-square bg-slate-100 relative overflow-hidden flex items-center justify-center">
                <ShoppingBag className="text-slate-300" size={48} />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white text-slate-900 px-4 py-2 rounded-lg font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    Quick View
                  </button>
                </div>
              </div>
              <div className="p-4">
                <div className="text-xs font-semibold text-blue-600 mb-1 uppercase tracking-wider">Category</div>
                <h3 className="font-semibold text-slate-900 mb-1 line-clamp-2">High Quality Industrial Product Model {i}</h3>
                <p className="text-lg font-bold text-slate-900 mb-2">$1,299.00 <span className="text-sm font-normal text-slate-500">/ piece</span></p>
                <p className="text-xs text-slate-500">Min. Order: 50 pieces</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
