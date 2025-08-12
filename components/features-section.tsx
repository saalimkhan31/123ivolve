import { Zap, Shield, Globe, BarChart3 } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Multi-Model AI Support",
      description:
        "Choose from GPT-4, Claude, Gemini, and other leading AI models to power your chatbot with the best technology available.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Bank-level encryption, SOC 2 compliance, and private cloud options ensure your data stays secure and private.",
    },
    {
      icon: Globe,
      title: "Easy Integration",
      description:
        "Deploy anywhere with our widget, REST API, or SDK. Integrate with your existing tools and workflows seamlessly.",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Track conversations, measure performance, and gain insights into user interactions with comprehensive analytics.",
    },
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Powerful Features</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Everything you need to build, deploy, and manage intelligent AI chatbots
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-panel p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 group bg-emerald-600"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-teal-400/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 text-white">
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
