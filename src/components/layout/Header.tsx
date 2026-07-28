"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="absolute w-full top-0 z-50 glass border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                S
              </div>
              <span className="font-heading font-bold text-2xl text-slate-900 tracking-tight">
                Supply<span className="text-blue-600">Hub</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <Link href="/suppliers" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Find Suppliers
            </Link>
            <Link href="/products" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Browse Products
            </Link>
            <Link href="/become-supplier" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Become Supplier
            </Link>
            <div className="flex items-center gap-4 ml-4">
              <Link href="#" className="text-slate-600 hover:text-blue-600">
                <Search size={20} />
              </Link>
              <div className="h-6 w-px bg-slate-200"></div>
              <Link
                href="/sign-in"
                className="text-sm font-medium text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-2"
              >
                <User size={18} />
                Sign In
              </Link>
              <Link
                href="#"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-md shadow-blue-500/20 hover:shadow-blue-500/40"
              >
                Request Quote
              </Link>
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 shadow-lg">
              <Link href="/suppliers" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-md">
                Find Suppliers
              </Link>
              <Link href="/products" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-md">
                Browse Products
              </Link>
              <Link href="/become-supplier" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-md">
                Become Supplier
              </Link>
              <div className="pt-4 border-t border-gray-100 flex flex-col gap-3 px-3">
                <Link href="/sign-in" className="flex items-center gap-2 text-base font-medium text-slate-700">
                  <User size={20} /> Sign In
                </Link>
                <Link href="#" className="w-full text-center bg-blue-600 text-white px-4 py-3 rounded-xl font-medium shadow-md">
                  Request Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
