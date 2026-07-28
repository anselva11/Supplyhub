"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, Mail, Phone, MapPin, ArrowRight, ShieldCheck, Globe, Zap } from "lucide-react";

export default function RegisterSupplierPage() {
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    phone: "",
    country: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Supplier registration submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Left Column - Information */}
      <div className="hidden md:flex md:w-1/2 bg-slate-900 p-12 lg:p-20 text-white flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-blue-600/30 blur-3xl rounded-full" />
          <div className="absolute bottom-[10%] -right-[20%] w-[80%] h-[80%] bg-purple-600/20 blur-3xl rounded-full" />
        </div>
        
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity mb-16">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              S
            </div>
            <span className="font-heading font-bold text-2xl text-white tracking-tight">
              Supply<span className="text-blue-400">Hub</span>
            </span>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold font-heading mb-6 leading-tight">
              Join thousands of trusted suppliers.
            </h1>
            <p className="text-lg text-slate-300 mb-12 max-w-md leading-relaxed">
              Register your business today to get access to a global network of buyers actively looking for your products.
            </p>
          </motion.div>
          
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/30">
                <Globe size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Global Reach</h3>
                <p className="text-slate-400 text-sm">Connect with active buyers from over 150 countries.</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 border border-purple-500/30">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Fast RFQ Processing</h3>
                <p className="text-slate-400 text-sm">Our AI matches your catalog with the most relevant quotes.</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 shrink-0 border border-green-500/30">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Secure & Verified</h3>
                <p className="text-slate-400 text-sm">We ensure all businesses on our platform are fully verified.</p>
              </div>
            </motion.div>
          </div>
        </div>
        
        <div className="relative z-10 mt-16 text-slate-400 text-sm">
          © {new Date().getFullYear()} SupplyHub Inc. All rights reserved.
        </div>
      </div>

      {/* Right Column - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-20 bg-white relative">
        <div className="w-full max-w-md">
          <div className="md:hidden mb-10 text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl mb-4">
              S
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Supplier Registration</h2>
          </div>
          
          <div className="mb-10 hidden md:block">
            <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Create your account</h2>
            <p className="text-slate-500 font-medium">Please fill in your company details.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="companyName">
                Company Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Building2 size={18} />
                </div>
                <input
                  type="text"
                  id="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-slate-50 hover:bg-slate-100 transition-colors text-slate-900 placeholder-slate-400 font-medium outline-none"
                  placeholder="Acme Corporation"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="email">
                Business Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-slate-50 hover:bg-slate-100 transition-colors text-slate-900 placeholder-slate-400 font-medium outline-none"
                  placeholder="contact@acme.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="phone">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Phone size={18} />
                </div>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-slate-50 hover:bg-slate-100 transition-colors text-slate-900 placeholder-slate-400 font-medium outline-none"
                  placeholder="+1 (555) 000-0000"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="country">
                Headquarters Country
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <MapPin size={18} />
                </div>
                <select
                  id="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-slate-50 hover:bg-slate-100 transition-colors text-slate-900 font-medium outline-none appearance-none"
                  required
                >
                  <option value="" disabled>Select a country...</option>
                  <option value="US">United States</option>
                  <option value="ID">Indonesia</option>
                  <option value="SG">Singapore</option>
                  <option value="MY">Malaysia</option>
                  <option value="JP">Japan</option>
                  <option value="CN">China</option>
                  <option value="IN">India</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-4 px-4 rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all active:scale-[0.98]"
              >
                Create Supplier Account
                <ArrowRight size={18} />
              </button>
            </div>
          </form>
          
          <p className="mt-8 text-center text-sm text-slate-500 font-medium">
            By registering, you agree to our{" "}
            <Link href="#" className="text-blue-600 hover:underline">Terms of Service</Link>
            {" "}and{" "}
            <Link href="#" className="text-blue-600 hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
