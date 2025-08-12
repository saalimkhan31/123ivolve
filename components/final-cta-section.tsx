import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function FinalCTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-green-500/20 rounded-3xl blur-xl"></div>

          {/* Content */}
          <div className="relative glass-panel p-12 rounded-3xl text-center">
            <div className="space-y-8">
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-400 rounded-2xl flex items-center justify-center mx-auto">
                <Sparkles className="w-8 h-8 text-white" />
              </div>

              {/* Heading */}
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold text-emerald-700">Ready to Build Your Custom AI Chatbot?</h2>
                <p className="text-xl text-gray-900 max-w-2xl mx-auto">
                  Join thousands of businesses already using our platform to create intelligent, custom AI chatbots that
                  understand their unique content and serve their customers better.
                </p>
              </div>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-12 py-4 rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/25 group"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>

                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>No credit card required</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span>14-day free trial</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
                <div className="text-center">
                  <div className="text-2xl font-bold text-black mb-1">10,000+</div>
                  <div className="text-sm text-gray-600">Active Chatbots</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-black mb-1">1M+</div>
                  <div className="text-sm text-gray-600">Messages Processed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-black mb-1">99.9%</div>
                  <div className="text-sm text-gray-600">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
