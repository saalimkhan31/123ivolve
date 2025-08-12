import { Button } from "@/components/ui/button"
import { Check, Star } from "lucide-react"

export function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      period: "forever",
      description: "Perfect for trying out our platform",
      features: ["1 AI chatbot", "100 messages/month", "Basic analytics", "Email support", "Standard AI models"],
      cta: "Get Started Free",
      popular: false,
    },
    {
      name: "Pro",
      price: "$49",
      period: "per month",
      description: "Best for growing businesses",
      features: [
        "5 AI chatbots",
        "10,000 messages/month",
        "Advanced analytics",
        "Priority support",
        "All AI models (GPT-4, Claude)",
        "Custom branding",
        "API access",
        "Integrations",
      ],
      cta: "Start Pro Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For large organizations",
      features: [
        "Unlimited chatbots",
        "Unlimited messages",
        "Advanced security",
        "Dedicated support",
        "Custom AI models",
        "White-label solution",
        "SLA guarantee",
        "Custom integrations",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ]

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-700 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-900 max-w-2xl mx-auto">
            Choose the perfect plan for your needs. Upgrade or downgrade at any time.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`glass-panel p-8 rounded-2xl relative transition-all duration-300 hover:bg-white/10 ${
                plan.popular ? "ring-2 ring-emerald-500/50 scale-105" : ""
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-emerald-500 to-green-400 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Star className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-emerald-700 mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-3xl font-bold text-black">{plan.price}</span>
                  {plan.period && <span className="text-gray-600 ml-1">/{plan.period}</span>}
                </div>
                <p className="text-gray-600 text-sm">{plan.description}</p>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-gradient-to-br from-emerald-500 to-green-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-gray-900 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                className={`w-full py-3 rounded-xl font-medium transition-all duration-200 ${
                  plan.popular
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white hover:shadow-lg hover:shadow-emerald-500/25"
                    : "glass-panel hover:bg-white/10 text-white border border-white/20"
                }`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12">
          <p className="text-gray-600 text-sm">All plans include 14-day free trial • No setup fees • Cancel anytime</p>
        </div>
      </div>
    </section>
  )
}
