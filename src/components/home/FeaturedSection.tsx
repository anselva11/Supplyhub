"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, MapPin, Award, Heart, Plus, Mail } from "lucide-react";

export default function FeaturedSection() {
  const suppliers = [
    {
      name: "PT. Indofood Sukses Makmur",
      logo: "https://images.unsplash.com/photo-1560159906-616fc98b1e06?w=150&h=150&fit=crop",
      rating: 4.9,
      responseRate: "98%",
      location: "Jakarta, Indonesia",
      certs: ["ISO 9001", "Halal", "BPOM"],
      productsCount: "1,240"
    },
    {
      name: "CV. Kayu Jati Jepara",
      logo: "https://images.unsplash.com/photo-1618220179428-22790b46a0eb?w=150&h=150&fit=crop",
      rating: 4.8,
      responseRate: "95%",
      location: "Jepara, Central Java",
      certs: ["FSC", "ISO 14001"],
      productsCount: "350"
    },
    {
      name: "PT. Krakatau Steel",
      logo: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=150&h=150&fit=crop",
      rating: 4.7,
      responseRate: "92%",
      location: "Cilegon, Banten",
      certs: ["ISO 9001", "SNI"],
      productsCount: "120"
    }
  ];

  const products = [
    {
      name: "Premium Arabica Coffee Beans - Grade A",
      image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=400&h=300&fit=crop",
      price: "Rp 150,000 / Kg",
      moq: "50 Kg",
      supplier: "PT. Sumatra Coffee",
      location: "Medan",
      rating: 4.9,
      leadTime: "7 Days"
    },
    {
      name: "Industrial Packaging Kraft Paper",
      image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=400&h=300&fit=crop",
      price: "Rp 8,500 / Roll",
      moq: "500 Rolls",
      supplier: "CV. Paperindo",
      location: "Surabaya",
      rating: 4.8,
      leadTime: "14 Days"
    },
    {
      name: "Raw Organic Cocoa Butter",
      image: "https://images.unsplash.com/photo-1549007953-2f2dc0b24019?w=400&h=300&fit=crop",
      price: "Rp 210,000 / Kg",
      moq: "100 Kg",
      supplier: "PT. Bali Cacao",
      location: "Bali",
      rating: 4.9,
      leadTime: "10 Days"
    },
    {
      name: "High Tensile Construction Steel Rebar",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=300&fit=crop",
      price: "Rp 12,000 / Kg",
      moq: "10 Tons",
      supplier: "PT. Krakatau Steel",
      location: "Cilegon",
      rating: 4.7,
      leadTime: "30 Days"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Suppliers */}
        <div className="mb-20">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 font-heading mb-2">Verified Top Suppliers</h2>
              <p className="text-slate-500">Partner with highly-rated manufacturers verified by SupplyHub.</p>
            </div>
            <button className="hidden sm:block text-blue-600 font-medium hover:text-blue-700 transition-colors">
              View All Suppliers &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {suppliers.map((supplier, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-blue-200 transition-all hover:shadow-lg hover:shadow-blue-500/5 group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <img src={supplier.logo} alt={supplier.name} className="w-16 h-16 rounded-xl object-cover bg-white p-1 border border-slate-200" />
                  <div className="flex-1">
                    <div className="flex items-center gap-1 mb-1">
                      <ShieldCheck size={16} className="text-blue-500" />
                      <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Verified</span>
                    </div>
                    <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">{supplier.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                      <Star size={14} className="text-orange-400 fill-orange-400" />
                      <span className="font-medium text-slate-700">{supplier.rating}</span>
                      <span>•</span>
                      <span>{supplier.responseRate} response</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {supplier.certs.map((cert, i) => (
                    <span key={i} className="flex items-center gap-1 text-xs font-medium text-slate-600 bg-white border border-slate-200 px-2 py-1 rounded-md">
                      <Award size={12} className="text-emerald-500" /> {cert}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200/60 mt-auto">
                  <div className="flex items-center gap-1 text-sm text-slate-500">
                    <MapPin size={14} /> {supplier.location}
                  </div>
                  <div className="text-sm font-medium text-slate-700">
                    {supplier.productsCount} Products
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                    <Mail size={16} /> Contact
                  </button>
                  <button className="flex-1 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white py-2 rounded-lg text-sm font-semibold transition-colors">
                    Visit Store
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div>
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 font-heading mb-2">Featured Products</h2>
              <p className="text-slate-500">Discover trending wholesale products with the best margins.</p>
            </div>
            <button className="hidden sm:block text-blue-600 font-medium hover:text-blue-700 transition-colors">
              Browse All Products &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index}
                className="bg-white rounded-2xl border border-slate-100 hover:border-slate-300 transition-all hover:shadow-xl group overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors shadow-sm">
                    <Heart size={16} />
                  </button>
                </div>
                
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-semibold text-slate-900 mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="mt-2 mb-4">
                    <div className="text-lg font-bold text-slate-900">{product.price}</div>
                    <div className="text-sm text-slate-500">MOQ: <span className="font-medium text-slate-700">{product.moq}</span></div>
                  </div>

                  <div className="mt-auto space-y-2">
                    <div className="flex items-center text-sm text-slate-500">
                      <ShieldCheck size={14} className="text-blue-500 mr-1" />
                      <span className="truncate">{product.supplier}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="flex items-center gap-1"><MapPin size={12} /> {product.location}</span>
                      <span className="flex items-center gap-1"><Star size={12} className="text-orange-400 fill-orange-400" /> {product.rating}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex gap-2">
                    <button className="flex-1 bg-slate-900 hover:bg-blue-600 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors">
                      Request Quote
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-colors">
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
