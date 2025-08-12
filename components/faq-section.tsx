"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "How quickly can I set up my AI chatbot?",
      answer:
        "You can have your custom AI chatbot up and running in under 5 minutes. Simply upload your documents, choose your AI model, and deploy. Our platform handles all the technical complexity for you.",
    },
    {
      question: "What types of documents can I upload?",
      answer:
        "We support a wide variety of formats including PDF, DOCX, TXT, CSV, and more. You can also add content from websites by providing URLs, or paste text directly into our platform.",
    },
    {
      question: "Which AI models do you support?",
      answer:
        "We support all major AI models including GPT-4, GPT-3.5, Claude, Gemini, and more. You can choose the model that best fits your needs and budget, and even switch between models as needed.",
    },
    {
      question: "Is my data secure and private?",
      answer:
        "Absolutely. We use bank-level encryption, are SOC 2 compliant, and offer private cloud deployments for enterprise customers. Your data is never used to train other models and remains completely private.",
    },
    {
      question: "Can I integrate the chatbot with my existing tools?",
      answer:
        "Yes! We offer multiple integration options including embeddable widgets, REST API, webhooks, and SDKs for popular platforms. You can easily integrate with your website, app, or existing workflow tools.",
    },
    {
      question: "What kind of support do you provide?",
      answer:
        "We offer email support for all users, priority support for Pro customers, and dedicated support for Enterprise clients. Our team is here to help you succeed with your AI chatbot implementation.",
    },
  ]

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-700 mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">Everything you need to know about our AI chatbot platform</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="glass-panel rounded-2xl overflow-hidden">
              <button
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-600 transition-transform duration-200 flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
