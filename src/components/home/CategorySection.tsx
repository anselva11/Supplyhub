"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, MapPin, Grid, Briefcase, ChevronDown } from "lucide-react";

export default function CategorySection() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchType, setSearchType] = useState("products");

  const handleSearch = () => {
    if (searchType === "products") {
      router.push(`/products?q=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push(`/suppliers?q=${encodeURIComponent(searchQuery)}`);
    }
  };
  const categories = [
    { name: "Food Ingredients", icon: "🌾", count: "12,000+" },
    { name: "Packaging", icon: "📦", count: "8,500+" },
    { name: "Machinery", icon: "⚙️", count: "4,200+" },
    { name: "Chemical", icon: "🧪", count: "3,800+" },
    { name: "Furniture Material", icon: "🪵", count: "6,100+" },
    { name: "Construction", icon: "🏗️", count: "9,300+" },
    { name: "Agriculture", icon: "🚜", count: "15,400+" },
    { name: "Plastic", icon: "🛢️", count: "5,700+" },
    { name: "Paper", icon: "📄", count: "4,900+" },
    { name: "Steel", icon: "🏗️", count: "3,100+" },
    { name: "Textile", icon: "🧵", count: "7,800+" },
    { name: "Electronics", icon: "🔌", count: "8,200+" },
    { name: "Medical", icon: "⚕️", count: "2,500+" },
    { name: "Industrial Equip", icon: "🏭", count: "4,600+" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Advanced Search Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6 -mt-32 relative z-20 mb-16"
        >
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
              <Search className="text-slate-400 mr-3" size={20} />
              <input 
                type="text" 
                placeholder="What are you looking for?" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="bg-transparent border-none outline-none w-full text-slate-700 placeholder-slate-400"
              />
            </div>
            
            <div className="w-full md:w-48 flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 cursor-pointer hover:bg-slate-100 transition-colors">
              <Grid className="text-slate-400 mr-2" size={18} />
              <span className="text-slate-600 text-sm flex-1">All Categories</span>
              <ChevronDown className="text-slate-400" size={16} />
            </div>

            <div className="w-full md:w-48 flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 cursor-pointer hover:bg-slate-100 transition-colors">
              <MapPin className="text-slate-400 mr-2" size={18} />
              <span className="text-slate-600 text-sm flex-1">Location</span>
              <ChevronDown className="text-slate-400" size={16} />
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-6 text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="searchType" 
                  checked={searchType === "products"}
                  onChange={() => setSearchType("products")}
                  className="text-blue-600 focus:ring-blue-500" 
                />
                <span className="text-slate-600 font-medium">Products</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="searchType" 
                  checked={searchType === "suppliers"}
                  onChange={() => setSearchType("suppliers")}
                  className="text-blue-600 focus:ring-blue-500" 
                />
                <span className="text-slate-600 font-medium">Suppliers</span>
              </label>
            </div>
            <div className="flex gap-4 w-full sm:w-auto">
              <Link href="/request-quotation" className="flex-1 sm:flex-none text-center bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-xl font-semibold transition-colors">
                Request Quotation
              </Link>
              <button 
                onClick={handleSearch}
                className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-md shadow-blue-500/20 transition-all hover:-translate-y-0.5"
              >
                Search
              </button>
            </div>
          </div>
        </motion.div>

        {/* Categories Grid */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 font-heading mb-2">Browse by Category</h2>
              <p className="text-slate-500">Find the right supplier for your industry needs.</p>
            </div>
            <button className="hidden sm:block text-blue-600 font-medium hover:text-blue-700 transition-colors">
              View All Categories &rarr;
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {categories.map((category, index) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                key={index}
                className="bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-100 p-4 rounded-2xl flex flex-col items-center text-center cursor-pointer transition-all hover:shadow-xl hover:shadow-blue-500/5 group"
              >
                <div className="w-14 h-14 bg-white border border-slate-100 rounded-full flex items-center justify-center text-2xl mb-3 shadow-sm group-hover:scale-110 group-hover:border-blue-200 transition-transform">
                  {category.icon}
                </div>
                <h3 className="text-sm font-semibold text-slate-700 group-hover:text-blue-600 transition-colors mb-1">
                  {category.name}
                </h3>
                <span className="text-xs text-slate-400">{category.count} Products</span>
              </motion.div>
            ))}
          </div>
          <button className="w-full mt-6 sm:hidden text-blue-600 font-medium py-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
            View All Categories
          </button>
        </div>

      </div>
    </section>
  );
}
