"use client";

import { motion } from "framer-motion";
import { FileEdit, Send, Scale, ShieldCheck, PackageCheck, ArrowRight } from "lucide-react";

export default function RfqWorkflowSection() {
  const steps = [
    {
      id: 1,
      title: "Submit RFQ",
      description: "Post your detailed procurement requirements in one click.",
      icon: FileEdit,
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: 2,
      title: "Receive Quotes",
      description: "Get multiple competitive offers from verified suppliers.",
      icon: Send,
      color: "bg-indigo-100 text-indigo-600"
    },
    {
      id: 3,
      title: "Compare Offers",
      description: "Evaluate price, MOQ, lead time, and supplier rating.",
      icon: Scale,
      color: "bg-purple-100 text-purple-600"
    },
    {
      id: 4,
      title: "Order Securely",
      description: "Pay using Escrow. Funds are protected until delivery.",
      icon: ShieldCheck,
      color: "bg-emerald-100 text-emerald-600"
    },
    {
      id: 5,
      title: "Delivered",
      description: "Confirm receipt and release payment to the supplier.",
      icon: PackageCheck,
      color: "bg-teal-100 text-teal-600"
    }
  ];

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-heading mb-6">
            Smarter Procurement with Request for Quotation (RFQ)
          </h2>
          <p className="text-lg text-slate-400">
            Stop wasting time calling suppliers one by one. Use our automated RFQ workflow to get the best wholesale deals instantly.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Hidden on mobile) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-slate-800 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  key={index}
                  className="flex flex-col items-center text-center group"
                >
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-xl relative ${step.color} group-hover:scale-110 transition-transform duration-300 z-10 bg-white`}>
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-800 rounded-full border-4 border-slate-900 flex items-center justify-center text-white text-sm font-bold">
                      {step.id}
                    </div>
                    <Icon size={32} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed px-2">
                    {step.description}
                  </p>

                  {/* Mobile Arrow */}
                  {index !== steps.length - 1 && (
                    <div className="lg:hidden mt-6 text-slate-700">
                      <ArrowRight size={24} />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-20 text-center">
          <a href="mailto:contact@supplyhub.com?subject=Submit%20Your%20First%20RFQ" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all shadow-lg shadow-blue-600/30 hover:-translate-y-1 inline-flex items-center gap-2">
            Submit Your First RFQ <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
