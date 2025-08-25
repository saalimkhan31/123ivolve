"use client";

import type React from "react";
import { DashboardBackground } from "@/components/dashboard-background";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Bot,
  Menu,
  X,
  Home,
  MessageSquare,
  Settings,
  BarChart3,
  Users,
  FileText,
  CreditCard,
  HelpCircle,
  LogOut,
  Bell,
  Search,
  Plus,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: "Dashboard", href: "/dashboard", active: true },
    { icon: Bot, label: "My Chatbots", href: "/dashboard/chatbots", count: 3 },
    {
      icon: MessageSquare,
      label: "Conversations",
      href: "/dashboard/conversations",
      count: 127,
    },
    { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
    { icon: FileText, label: "Knowledge Base", href: "/dashboard/knowledge" },
    { icon: Users, label: "Team", href: "/dashboard/team" },
    { icon: Settings, label: "Settings", href: "/dashboard/settings" },
    { icon: CreditCard, label: "Billing", href: "/dashboard/billing" },
    { icon: HelpCircle, label: "Help & Support", href: "/dashboard/help" },
  ];

  return (
    <div className="min-h-screen bg-[#ecfdf5] flex">
      <DashboardBackground />

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Fixed on desktop, overlay on mobile */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-80 sm:w-72 lg:relative lg:w-64 xl:w-72 glass-panel shadow-2xl transform transition-all duration-300 ease-in-out lg:transform-none lg:shadow-lg ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 lg:p-6 border-b border-gray-200/50">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl lg:text-2xl font-bold gradient-text">
                CustomAI
              </span>
            </div>
            <button
              className="lg:hidden text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 lg:px-6 py-6 space-y-2 overflow-y-auto">
            {menuItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                onClick={() =>
                  window.innerWidth < 1024 && setSidebarOpen(false)
                }
                className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group touch-manipulation ${
                  item.active
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm"
                    : "text-gray-700 hover:bg-white/50 hover:shadow-sm"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon
                    className={`w-5 h-5 ${
                      item.active ? "text-emerald-600" : "text-gray-500"
                    }`}
                  />
                  <span className="font-medium">{item.label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {item.count && (
                    <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full min-w-[20px] text-center font-medium">
                      {item.count}
                    </span>
                  )}
                  <ChevronRight className="w-4 h-4 text-gray-400 lg:hidden" />
                </div>
              </Link>
            ))}
          </nav>

          {/* User Profile */}
          <div className="p-4 lg:p-6 border-t border-gray-200/50">
            <div className="flex items-center space-x-3 mb-4 p-3 rounded-xl hover:bg-white/30 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-400 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold">JD</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">John Doe</p>
                <p className="text-sm text-gray-500 truncate">
                  john@example.com
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              className="w-full justify-start text-gray-700 hover:text-red-600 hover:bg-red-50 py-3 touch-manipulation"
            >
              <LogOut className="w-4 h-4 mr-3" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top header */}
        <header className="glass-panel shadow-sm border-b border-emerald-200/50 sticky top-0 z-30">
          <div className="flex items-center justify-between px-4 lg:px-6 xl:px-8 py-4">
            <div className="flex items-center space-x-4">
              <button
                className="lg:hidden text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors touch-manipulation"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Search - Desktop */}
              <div className="hidden md:block relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search chatbots, conversations..."
                  className="pl-10 pr-4 py-2.5 glass-panel border border-emerald-200/50 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 w-64 xl:w-80 bg-white/50 text-sm"
                />
              </div>

              {/* Mobile Search Toggle */}
              <button
                className="md:hidden text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors touch-manipulation"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center space-x-3 lg:space-x-4">
              {/* Create Button - Desktop */}
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white hidden md:flex px-6 py-2.5 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300">
                <Plus className="w-4 h-4 mr-2" />
                New Chatbot
              </Button>

              {/* Create Button - Mobile */}
              <Button className="md:hidden bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl shadow-lg">
                <Plus className="w-5 h-5" />
              </Button>

              {/* Notifications */}
              <button className="relative p-2.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors touch-manipulation">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              </button>

              {/* Profile */}
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-400 rounded-xl flex items-center justify-center cursor-pointer hover:scale-105 transition-transform touch-manipulation shadow-lg">
                <span className="text-white text-sm font-semibold">JD</span>
              </div>
            </div>
          </div>

          {/* Mobile Search Bar */}
          {searchOpen && (
            <div className="md:hidden px-4 pb-4 border-t border-gray-200/50 animate-slide-up">
              <div className="relative mt-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-3 glass-panel border border-emerald-200/50 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white/50 text-sm"
                  autoFocus
                />
              </div>
            </div>
          )}
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6 xl:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
