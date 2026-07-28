"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Globe2, ShieldCheck, ArrowRight } from "lucide-react";

export default function BecomeSupplierPage() {
  const benefits = [
    { icon: Globe2, title: "Global Reach", desc: "Expand your business and reach millions of active buyers worldwide." },
    { icon: TrendingUp, title: "Increased Sales", desc: "Our verified suppliers see an average of 300% increase in inquiries." },
    { icon: ShieldCheck, title: "Secure Platform", desc: "Safe transactions and verified buyer profiles for peace of mind." },
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-slate-900 text-white py-24 lg:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[130%] bg-blue-600/20 blur-3xl rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-semibold mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                Join the Network
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl lg:text-6xl font-bold font-heading mb-6 leading-tight"
              >
                Grow Your Business With SupplyHub
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-slate-300 mb-8 max-w-lg"
              >
                Become a verified supplier today and start receiving high-quality RFQs from businesses looking for your exact products.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Link href="/register-supplier" className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-colors flex items-center gap-2">
                  Start Selling Now <ArrowRight size={20} />
                </Link>
                <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold transition-colors border border-white/10">
                  Talk to Sales
                </button>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-3xl transform rotate-3 scale-105 opacity-50 blur-xl"></div>
              <div className="bg-slate-800 border border-slate-700 p-8 rounded-3xl relative z-10 shadow-2xl">
                <h3 className="text-2xl font-bold mb-6">Simple Application</h3>
                <div className="space-y-4">
                  {[
                    "Create your company profile",
                    "Verify your business identity",
                    "Upload your product catalog",
                    "Start receiving quotes"
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold shrink-0">
                        {i + 1}
                      </div>
                      <span className="text-slate-300">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Sell on SupplyHub?</h2>
            <p className="text-slate-600">We provide all the tools you need to succeed in B2B ecommerce.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                  <b.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{b.title}</h3>
                <p className="text-slate-600 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
