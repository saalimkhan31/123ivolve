import { Upload, Brain, Rocket } from "lucide-react"

export function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      title: "Upload Your Content",
      description:
        "Upload documents (PDF, DOCX), websites, or paste text. Our system processes and prepares your data for training.",
      step: "01",
      color: "from-emerald-400 to-green-400",
    },
    {
      icon: Brain,
      title: "Train Your AI",
      description:
        "Choose from GPT-4, Claude, or other advanced models. Our platform automatically trains your custom chatbot on your content.",
      step: "02",
      color: "from-green-400 to-teal-400",
    },
    {
      icon: Rocket,
      title: "Deploy & Chat",
      description:
        "Deploy via widget, API, or app integration. Your AI chatbot is ready to answer questions about your specific content.",
      step: "03",
      color: "from-teal-400 to-emerald-400",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
            Get your custom AI chatbot up and running in three simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative animate-scale-in" style={{ animationDelay: `${index * 0.2}s` }}>
              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-emerald-300 to-green-300 transform translate-x-4 z-0 animate-pulse"></div>
              )}

              <div className="glass-panel p-8 rounded-2xl text-center relative z-10 hover-lift hover-glow group transition-all duration-500">
                {/* Step Number */}
                <div
                  className={`absolute -top-4 left-8 bg-gradient-to-r ${step.color} text-white text-sm font-bold px-3 py-1 rounded-full animate-bounce-slow`}
                >
                  {step.step}
                </div>

                {/* Icon */}
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${step.color} bg-opacity-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-125 transition-all duration-500 animate-pulse-slow`}
                >
                  <step.icon className="w-8 h-8 text-emerald-600" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-emerald-700 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed font-medium">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
