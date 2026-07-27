"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Tags, FileText, Lock, Brain, Truck, CreditCard } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      title: "Verified Supplier",
      description: "Every supplier on our platform undergoes strict legal and operational verification.",
      icon: ShieldCheck,
      color: "bg-blue-100 text-blue-600 border-blue-200"
    },
    {
      title: "Transparent Pricing",
      description: "View MOQ, unit price, wholesale price, and production lead time upfront.",
      icon: Tags,
      color: "bg-emerald-100 text-emerald-600 border-emerald-200"
    },
    {
      title: "RFQ System",
      description: "Request one quotation and receive competitive offers from multiple suppliers.",
      icon: FileText,
      color: "bg-orange-100 text-orange-600 border-orange-200"
    },
    {
      title: "Escrow Payment",
      description: "Funds are held securely and released only after goods are received and verified.",
      icon: Lock,
      color: "bg-slate-100 text-slate-600 border-slate-200"
    },
    {
      title: "AI Recommendation",
      description: "Smart algorithms find suppliers based on price, rating, location, and history.",
      icon: Brain,
      color: "bg-purple-100 text-purple-600 border-purple-200"
    },
    {
      title: "Integrated Logistics",
      description: "Compare shipping costs, track deliveries real-time, and manage insurance.",
      icon: Truck,
      color: "bg-sky-100 text-sky-600 border-sky-200"
    },
    {
      title: "BNPL for Business",
      description: "Flexible financing and working capital support for SMEs with fast approval.",
      icon: CreditCard,
      color: "bg-rose-100 text-rose-600 border-rose-200"
    }
  ];

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-40 -left-20 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-2 block">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading mb-6">
            The Safest Way to Source B2B in Indonesia
          </h2>
          <p className="text-lg text-slate-600">
            SupplyHub provides an end-to-end procurement ecosystem designed specifically for the needs of Indonesian SMEs and manufacturers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            // Make the first item span 2 columns on large screens for a masonry-like feel
            const isLarge = index === 0;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index}
                className={`bg-white p-8 rounded-2xl border border-slate-200 hover:border-blue-300 transition-all hover:shadow-xl hover:shadow-blue-500/5 group ${isLarge ? 'md:col-span-2' : ''}`}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 border ${feature.color} group-hover:scale-110 transition-transform`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 font-heading">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
