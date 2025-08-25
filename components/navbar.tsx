"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Bot, ArrowRight } from "lucide-react";

export function Navbar() {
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
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-4" : "py-2"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`glass-panel rounded-2xl px-6 py-3 transition-all duration-300 hover-lift ${
            isScrolled ? "glow-emerald" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2 animate-fade-in">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center animate-pulse-slow">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">CustomAI</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#home"
                className="text-gray-900 hover:text-emerald-600 transition-all duration-300 hover:scale-105 font-medium"
              >
                Home
              </a>
              <a
                href="#features"
                className="text-gray-900 hover:text-emerald-600 transition-all duration-300 hover:scale-105 font-medium"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-gray-900 hover:text-emerald-600 transition-all duration-300 hover:scale-105 font-medium"
              >
                Pricing
              </a>
              <a
                href="#faq"
                className="text-gray-900 hover:text-emerald-600 transition-all duration-300 hover:scale-105 font-medium"
              >
                FAQ
              </a>
            </div>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center space-x-4">
              <Button
                variant="ghost"
                className="text-gray-900 hover:text-emerald-600 hover:bg-emerald-100 transition-all duration-300 hover:scale-105 font-medium"
              >
                Login
              </Button>
              <Button className="gradient-bg hover:opacity-90 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg shimmer">
                Try Free
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-900 hover:text-emerald-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-emerald-200 animate-slide-up">
              <div className="flex flex-col space-y-4">
                <a
                  href="#home"
                  className="text-gray-900 hover:text-emerald-600 transition-colors font-medium"
                >
                  Home
                </a>
                <a
                  href="#features"
                  className="text-gray-900 hover:text-emerald-600 transition-colors font-medium"
                >
                  Features
                </a>
                <a
                  href="#pricing"
                  className="text-gray-900 hover:text-emerald-600 transition-colors font-medium"
                >
                  Pricing
                </a>
                <a
                  href="#faq"
                  className="text-gray-900 hover:text-emerald-600 transition-colors font-medium"
                >
                  FAQ
                </a>
                <div className="flex flex-col space-y-2 pt-4">
                  <Button
                    variant="ghost"
                    className="text-gray-900 hover:text-emerald-600 hover:bg-emerald-100 justify-start font-medium"
                  >
                    Login
                  </Button>

                  <Button
                    size="lg"
                    className="bg-emerald-600 hover:bg-emerald-700 text-emerald-950 px-8 py-4 rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl group shimmer"
                  >
                    Try Free
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
