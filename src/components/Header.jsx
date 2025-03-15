"use client";

import { useState, useEffect } from "react";
import { Sparkles, Stars, Zap, Menu, X } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full py-4 px-6 flex justify-center items-center sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "backdrop-blur-lg shadow-md border-b border-white/20 dark:border-slate-800/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl w-full flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="h-10 w-10 relative overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-80"></div>
              <div className="absolute inset-[2px] bg-white dark:bg-slate-900 rounded-lg flex items-center justify-center">
                <div className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 font-bold text-xl">
                  D
                </div>
              </div>
            </div>
          </div>

          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              DreamCanvas
              <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                AI
              </span>
              <Sparkles className="w-4 h-4 text-indigo-500" />
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden md:block">
              Transform imagination into stunning visuals
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium">
            <Stars className="w-4 h-4" />
            Gallery
          </button>

          <button className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white border-0 hover:shadow-md hover:shadow-indigo-500/20 transition-all duration-300 flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium">
            <Zap className="w-4 h-4" />
            Create Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 p-2 rounded-md"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white dark:bg-slate-900 shadow-lg border-b border-slate-200 dark:border-slate-800 py-4 px-6 md:hidden z-40 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-2">
            <button className="w-full justify-start text-slate-800 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 px-3 py-2 text-sm rounded-md font-medium text-left">
              <Stars className="w-4 h-4" />
              Gallery
            </button>

            <button className="w-full justify-start bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white border-0 flex items-center gap-1.5 px-3 py-2 text-sm rounded-md font-medium text-left">
              <Zap className="w-4 h-4" />
              Create Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
