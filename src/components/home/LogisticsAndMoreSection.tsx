"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, Calculator, Map, ShieldCheck, Wallet, CheckCircle, ArrowRight, Star } from "lucide-react";

export default function LogisticsAndMoreSection() {
  const testimonials = [
    {
      name: "Budi Santoso",
      role: "Owner, PT. Maju Bersama",
      text: "SupplyHub completely transformed our procurement process. We reduced raw material costs by 15% and no longer worry about unreliable suppliers.",
      rating: 5
    },
    {
      name: "Siti Rahma",
      role: "Procurement Manager",
      text: "The RFQ feature is a game-changer. I get multiple quotes within hours and the Escrow payment gives our finance team peace of mind.",
      rating: 5
    },
    {
      name: "Hendrik Wijaya",
      role: "Director, CV. Abadi",
      text: "We used the BNPL feature to scale our inventory before peak season. Fast approval and transparent fees. Highly recommended!",
      rating: 4
    }
  ];

  return (
    <div className="bg-slate-50">
      {/* Logistics & BNPL Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Logistics */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50"
          >
            <div className="w-14 h-14 bg-sky-100 text-sky-600 rounded-xl flex items-center justify-center mb-6">
              <Truck size={28} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-heading mb-4">Integrated Logistics</h3>
            <p className="text-slate-600 mb-8">
              Seamlessly connect with Indonesia's top logistics providers. Compare rates, track shipments in real-time, and get automatic insurance for high-value cargo.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3">
                <Calculator size={18} className="text-blue-500" />
                <span className="text-sm font-medium text-slate-700">Shipping Calculator</span>
              </div>
              <div className="flex items-center gap-3">
                <Map size={18} className="text-emerald-500" />
                <span className="text-sm font-medium text-slate-700">Real-Time Tracking</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck size={18} className="text-purple-500" />
                <span className="text-sm font-medium text-slate-700">Cargo Insurance</span>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-4">Logistics Partners</p>
              <div className="flex flex-wrap gap-4 opacity-70">
                {/* Mock logos */}
                <div className="h-8 px-4 bg-slate-100 rounded flex items-center text-sm font-bold text-slate-500">J&T Cargo</div>
                <div className="h-8 px-4 bg-slate-100 rounded flex items-center text-sm font-bold text-slate-500">JNE</div>
                <div className="h-8 px-4 bg-slate-100 rounded flex items-center text-sm font-bold text-slate-500">Deliveree</div>
                <div className="h-8 px-4 bg-slate-100 rounded flex items-center text-sm font-bold text-slate-500">Lalamove</div>
              </div>
            </div>
          </motion.div>

          {/* BNPL */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-xl shadow-blue-900/20 relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/10 text-emerald-400 rounded-xl flex items-center justify-center mb-6 border border-white/10">
                <Wallet size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white font-heading mb-4">Buy Now, Pay Later</h3>
              <p className="text-slate-400 mb-8">
                Empower your SME with flexible B2B financing. Access up to Rp 2 Billion in working capital to purchase raw materials today and pay up to 90 days later.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-emerald-500 shrink-0" />
                  <span className="text-sm font-medium text-slate-300">Fast approval within 24 hours</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-emerald-500 shrink-0" />
                  <span className="text-sm font-medium text-slate-300">Competitive interest rates from 1.5%/month</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-emerald-500 shrink-0" />
                  <span className="text-sm font-medium text-slate-300">No collateral required for up to Rp 200M</span>
                </li>
              </ul>

              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2">
                Check Eligibility <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading mb-6">
              Trusted by 150,000+ Indonesian SMEs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="bg-slate-50 p-8 rounded-2xl border border-slate-100"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} size={16} className={index < t.rating ? "text-orange-400 fill-orange-400" : "text-slate-300 fill-slate-300"} />
                  ))}
                </div>
                <p className="text-slate-700 italic mb-8">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 font-bold flex items-center justify-center rounded-full text-lg">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white font-heading mb-8">
            Ready to transform your procurement?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/suppliers" className="inline-block bg-white hover:bg-slate-50 text-blue-700 px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl hover:-translate-y-1">
              Find Suppliers Now
            </Link>
            <Link href="/become-supplier" className="inline-block bg-transparent hover:bg-blue-700/50 border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-bold transition-all hover:-translate-y-1">
              Become a Supplier
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
