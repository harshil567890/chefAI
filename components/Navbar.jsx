'use client';

import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';
import { signIn, signOut } from 'next-auth/react';
import { ChefHat, Menu, X, User as UserIcon } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-emerald-500 p-2 rounded-lg text-slate-950">
              <ChefHat size={24} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 tracking-tight">
              ChefAI
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors">Generator</Link>
            {isAuthenticated && (
              <Link href="/dashboard" className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors">My Recipes</Link>
            )}
            
            <div className="flex items-center space-x-4">
              {isLoading ? (
                <div className="w-20 h-8 bg-slate-800 animate-pulse rounded-md"></div>
              ) : isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {user?.image ? (
                      <img src={user.image} alt={user.name} className="w-8 h-8 rounded-full border border-emerald-500" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-emerald-500">
                        <UserIcon size={16} className="text-emerald-500" />
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => signOut()}
                    className="text-sm font-medium text-slate-300 hover:text-rose-400 transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => signIn('google')}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-semibold py-2 px-5 rounded-full transition-all flex items-center shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-300 hover:text-emerald-400 focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800"
          >
            <div className="px-4 py-4 flex flex-col space-y-4">
              <Link 
                href="/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-medium text-slate-300 hover:text-emerald-400"
              >
                Generator
              </Link>
              {isAuthenticated && (
                <Link 
                  href="/dashboard" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-medium text-slate-300 hover:text-emerald-400"
                >
                  My Recipes
                </Link>
              )}
              {isAuthenticated ? (
                <button 
                  onClick={() => { signOut(); setIsMobileMenuOpen(false); }}
                  className="text-left text-base font-medium text-rose-400"
                >
                  Sign Out
                </button>
              ) : (
                <button 
                  onClick={() => { signIn('google'); setIsMobileMenuOpen(false); }}
                  className="bg-emerald-500 text-slate-950 text-base font-semibold py-2 px-4 rounded-md text-center"
                >
                  Sign In with Google
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
