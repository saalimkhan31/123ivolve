import { Button } from "@/components/ui/button"
import { Play, ArrowRight, Sparkles, Star } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full hover-glow animate-bounce-slow">
                <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
                <span className="text-sm text-gray-900 font-medium">Powered by GPT-4 & Claude</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight animate-slide-up">
                Train Your Own <span className="gradient-text animate-pulse-slow">Custom AI Chatbot</span> in Minutes
              </h1>

              <p
                className="text-xl text-gray-600 leading-relaxed animate-fade-in font-medium"
                style={{ animationDelay: "0.3s" }}
              >
                Upload your documents, train with advanced AI models, and deploy intelligent chatbots that understand
                your business. No coding required.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-scale-in" style={{ animationDelay: "0.6s" }}>
              <Button
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-emerald-950 px-8 py-4 rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl group shimmer"
              >
                Try Free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
              </Button>

              <Button
                size="lg"
                variant="ghost"
                className="glass-panel hover:bg-emerald-100 text-gray-600 px-8 py-4 rounded-xl font-medium group hover-lift"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-125 transition-transform duration-300" />
                Watch Demo
              </Button>
            </div>

            <div
              className="flex items-center space-x-8 text-sm text-gray-600 animate-fade-in font-medium"
              style={{ animationDelay: "0.9s" }}
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span>5-minute setup</span>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative animate-scale-in" style={{ animationDelay: "0.4s" }}>
            <div className="glass-panel p-8 rounded-2xl hover-lift hover-glow">
              <div className="space-y-6">
                {/* Mock Dashboard Header */}
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">AI Training Dashboard</h3>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-600 font-medium">Training Complete</span>
                  </div>
                </div>

                {/* Mock Progress Bars */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2 font-medium">
                      <span>Document Processing</span>
                      <span>100%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="gradient-bg h-2 rounded-full w-full shimmer"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2 font-medium">
                      <span>AI Model Training</span>
                      <span>100%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="gradient-bg h-2 rounded-full w-full shimmer"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2 font-medium">
                      <span>Deployment</span>
                      <span>Ready</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="gradient-bg h-2 rounded-full w-full shimmer"></div>
                    </div>
                  </div>
                </div>

                {/* Mock Chat Preview */}
                <div className="glass-panel p-4 rounded-xl hover-lift">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center flex-shrink-0 animate-pulse-slow">
                        <span className="text-xs font-bold text-white">AI</span>
                      </div>
                      <div className="glass-panel p-3 rounded-lg flex-1 hover-lift">
                        <p className="text-sm text-gray-900 font-medium">
                          Hello! I&apos;m your custom AI assistant. I&apos;ve been trained on your documents and I&apos;m ready to help
                          answer questions about your business.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-emerald-300/40 to-green-300/40 rounded-full blur-xl animate-float"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-teal-300/40 to-emerald-300/40 rounded-full blur-xl animate-float-delayed"></div>

            {/* Floating Stars */}
            <Star className="absolute top-10 right-10 w-6 h-6 text-yellow-400 animate-pulse" />
            <Star className="absolute bottom-20 left-10 w-4 h-4 text-pink-400 animate-bounce-slow" />
          </div>
        </div>
      </div>
    </section>
  )
}
