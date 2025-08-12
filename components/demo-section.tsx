import { Button } from "@/components/ui/button"
import { Play, MessageCircle } from "lucide-react"

export function DemoSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-700 mb-4">See It In Action</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Watch how easy it is to create and deploy your custom AI chatbot
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Video Container */}
          <div className="glass-panel p-8 rounded-3xl">
            <div className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden">
              {/* Mock Video Thumbnail */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-400/10"></div>

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Button
                  size="lg"
                  className="w-20 h-20 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 group"
                >
                  <Play className="w-8 h-8 text-white ml-1 group-hover:scale-110 transition-transform" />
                </Button>
              </div>

              {/* Mock Chat Interface */}
              <div className="absolute bottom-4 right-4 glass-panel p-4 rounded-xl max-w-sm">
                <div className="flex items-center space-x-2 mb-3">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-medium text-gray-900">Live Demo Chat</span>
                </div>
                <div className="space-y-2">
                  <div className="bg-emerald-500/20 text-emerald-100 text-xs p-2 rounded-lg">
                    What are your pricing plans?
                  </div>
                  <div className="bg-white/10 text-gray-600 text-xs p-2 rounded-lg">
                    We offer three plans: Starter (free), Pro ($49/month), and Enterprise (custom pricing)...
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-4 left-4 glass-panel px-3 py-1 rounded-full">
                <span className="text-xs text-gray-600">2:34 Demo</span>
              </div>
            </div>
          </div>

          {/* Bottom Quote */}
          <div className="text-center mt-8">
            <p className="text-lg text-gray-600 italic">&ldquo;Train. Chat. Improve. Repeat.&ldquo;</p>
          </div>

          {/* Floating Background Elements */}
          <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-teal-400/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br from-teal-400/10 to-blue-500/10 rounded-full blur-2xl"></div>
        </div>
      </div>
    </section>
  )
}
