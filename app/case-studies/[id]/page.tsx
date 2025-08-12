"use client"

import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/badge"
import {
  ArrowLeft,
  Calendar,
  BarChart3,
  TrendingUp,
  CheckCircle,
  Factory,
  CreditCard,
  GraduationCap,
  ShoppingBag,
  Stethoscope,
  Truck,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function CaseStudyPage() {
  const params = useParams()
  const caseStudyId = params.id as string

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  // This would typically come from a database or API
  const caseStudies = {
    "predictive-maintenance": {
      id: "predictive-maintenance",
      icon: <Factory className="h-10 w-10 text-purple-500" />,
      title: "Predictive Maintenance",
      industry: "Manufacturing",
      client: "Global Manufacturing Corp",
      description:
        "Our AI system analyzes equipment sensor data to predict failures before they occur, scheduling maintenance only when needed.",
      challenge:
        "Global Manufacturing Corp was experiencing significant downtime due to unexpected equipment failures, resulting in production delays and increased maintenance costs. Traditional scheduled maintenance was inefficient, often replacing parts that still had useful life remaining.",
      solution:
        "We implemented a predictive maintenance solution that collects and analyzes real-time sensor data from manufacturing equipment. Using machine learning algorithms, the system identifies patterns that precede equipment failures and predicts when maintenance is actually needed.",
      implementation: [
        "Installed IoT sensors on critical manufacturing equipment",
        "Developed a real-time data collection and processing pipeline",
        "Created machine learning models trained on historical failure data",
        "Built a dashboard for maintenance teams to visualize equipment health",
        "Integrated with existing maintenance management systems",
      ],
      results: [
        "Reduced downtime by 40%",
        "Saved $10M annually in maintenance costs",
        "Extended equipment lifespan by 25%",
        "Improved production efficiency by 15%",
      ],
      testimonial: {
        quote:
          "The predictive maintenance solution developed by AI Innovate has transformed our maintenance operations. We've seen a dramatic reduction in unplanned downtime and significant cost savings. The system continues to improve as it learns from new data, making our operations more efficient every day.",
        author: "John Smith",
        title: "VP of Operations, Global Manufacturing Corp",
      },
      date: "January 2024",
      tags: ["AI", "IoT", "Predictive Analytics", "Manufacturing"],
      image: "/placeholder.svg?height=600&width=1200",
      chartImage: "/placeholder.svg?height=400&width=800",
    },
    "fraud-detection": {
      id: "fraud-detection",
      icon: <CreditCard className="h-10 w-10 text-cyan-500" />,
      title: "Fraud Detection",
      industry: "Finance",
      client: "International Banking Group",
      description:
        "Our machine learning models analyze transaction patterns in real-time to identify and prevent fraudulent activities.",
      challenge:
        "International Banking Group was facing increasing fraud losses and customer complaints due to unauthorized transactions. Their existing rule-based fraud detection system had a high rate of false positives, causing legitimate transactions to be declined and frustrating customers.",
      solution:
        "We developed a real-time fraud detection system using advanced machine learning algorithms that analyze transaction patterns, customer behavior, and contextual information to accurately identify fraudulent activities while minimizing false positives.",
      implementation: [
        "Built a real-time transaction monitoring system",
        "Developed machine learning models trained on historical transaction data",
        "Implemented a risk scoring system for each transaction",
        "Created an alert management system for fraud analysts",
        "Designed a feedback loop to continuously improve model accuracy",
      ],
      results: [
        "Reduced fraud by 60% using real-time analytics",
        "Saved $25M in potential fraud losses",
        "Decreased false positives by 35%",
        "Improved customer trust and satisfaction",
      ],
      testimonial: {
        quote:
          "The AI-powered fraud detection system has revolutionized our approach to security. Not only has it significantly reduced fraud losses, but the decrease in false positives has improved our customer experience dramatically. The system's ability to adapt to new fraud patterns has kept us one step ahead of fraudsters.",
        author: "Sarah Johnson",
        title: "Chief Security Officer, International Banking Group",
      },
      date: "November 2023",
      tags: ["Machine Learning", "Real-time Analytics", "Security", "Finance"],
      image: "/placeholder.svg?height=600&width=1200",
      chartImage: "/placeholder.svg?height=400&width=800",
    },
    "personalized-learning": {
      id: "personalized-learning",
      icon: <GraduationCap className="h-10 w-10 text-pink-500" />,
      title: "Personalized Learning",
      industry: "Education",
      client: "EdTech Innovations",
      description:
        "Our adaptive learning platform uses AI to customize educational content based on each student's learning style and progress.",
      challenge:
        "EdTech Innovations wanted to address the one-size-fits-all approach to education that fails to meet the diverse needs of students. They needed a solution that could adapt to individual learning styles, pace, and knowledge gaps to improve learning outcomes.",
      solution:
        "We developed an adaptive learning platform that uses AI to analyze student performance and behavior, then dynamically adjusts content, difficulty, and teaching methods to match each student's unique learning profile.",
      implementation: [
        "Created a comprehensive student profiling system",
        "Developed adaptive content sequencing algorithms",
        "Implemented real-time performance analytics",
        "Built personalized recommendation engines for learning resources",
        "Designed an intuitive dashboard for students and educators",
      ],
      results: [
        "Improved student performance by 30%",
        "Increased course completion rates by 45%",
        "Reduced learning time by 25%",
        "Enhanced student engagement and satisfaction",
      ],
      testimonial: {
        quote:
          "The personalized learning platform has transformed how we deliver education. Students are more engaged, learning more effectively, and achieving better outcomes. The insights provided to our educators have also improved their teaching methods and ability to support struggling students.",
        author: "Dr. Emily Chen",
        title: "Chief Learning Officer, EdTech Innovations",
      },
      date: "March 2024",
      tags: ["AI", "Personalization", "EdTech", "Education"],
      image: "/placeholder.svg?height=600&width=1200",
      chartImage: "/placeholder.svg?height=400&width=800",
    },
    "inventory-optimization": {
      id: "inventory-optimization",
      icon: <ShoppingBag className="h-10 w-10 text-indigo-500" />,
      title: "Inventory Optimization",
      industry: "Retail",
      client: "Global Retail Chain",
      description:
        "Our AI-powered inventory management system predicts demand patterns and optimizes stock levels across multiple locations.",
      challenge:
        "Global Retail Chain was struggling with inventory management across their 500+ stores. They faced issues with overstocking in some locations and stockouts in others, leading to lost sales and excessive carrying costs.",
      solution:
        "We implemented an AI-powered inventory optimization system that analyzes historical sales data, seasonal trends, promotional events, and external factors to accurately forecast demand and optimize inventory levels across all locations.",
      implementation: [
        "Developed demand forecasting models for each product category",
        "Created store-specific inventory optimization algorithms",
        "Implemented automated replenishment recommendations",
        "Built a centralized inventory management dashboard",
        "Integrated with existing ERP and POS systems",
      ],
      results: [
        "Reduced inventory costs by 22%",
        "Decreased stockouts by 35%",
        "Improved inventory turnover by 28%",
        "Enhanced customer satisfaction with product availability",
      ],
      testimonial: {
        quote:
          "The inventory optimization solution has transformed our supply chain operations. We've significantly reduced both stockouts and excess inventory, improving our bottom line while enhancing customer satisfaction. The system's ability to adapt to changing market conditions has been particularly valuable during unpredictable periods.",
        author: "Michael Rodriguez",
        title: "Supply Chain Director, Global Retail Chain",
      },
      date: "February 2024",
      tags: ["AI", "Demand Forecasting", "Supply Chain", "Retail"],
      image: "/placeholder.svg?height=600&width=1200",
      chartImage: "/placeholder.svg?height=400&width=800",
    },
    "patient-risk-prediction": {
      id: "patient-risk-prediction",
      icon: <Stethoscope className="h-10 w-10 text-green-500" />,
      title: "Patient Risk Prediction",
      industry: "Healthcare",
      client: "Regional Healthcare Network",
      description:
        "Our predictive analytics solution identifies patients at high risk of readmission, enabling proactive interventions.",
      challenge:
        "Regional Healthcare Network was experiencing high readmission rates, which negatively impacted patient outcomes and increased healthcare costs. They needed a way to identify high-risk patients and intervene proactively before their conditions worsened.",
      solution:
        "We developed a patient risk prediction system that analyzes electronic health records, demographic information, and social determinants of health to identify patients at high risk of readmission or complications.",
      implementation: [
        "Built a secure data integration platform for patient records",
        "Developed risk prediction models for various conditions",
        "Created a clinical decision support system for healthcare providers",
        "Implemented automated alert systems for high-risk patients",
        "Designed intervention workflow tools for care management teams",
      ],
      results: [
        "Reduced readmission rates by 32%",
        "Saved $8M in annual healthcare costs",
        "Improved patient outcomes and quality of care",
        "Enhanced resource allocation efficiency",
      ],
      testimonial: {
        quote:
          "The patient risk prediction system has revolutionized how we deliver care. By identifying high-risk patients early, we can intervene proactively and prevent complications. This has not only improved patient outcomes but also significantly reduced costs associated with readmissions.",
        author: "Dr. James Wilson",
        title: "Chief Medical Officer, Regional Healthcare Network",
      },
      date: "December 2023",
      tags: ["Healthcare Analytics", "Predictive Modeling", "Patient Care", "Healthcare"],
      image: "/placeholder.svg?height=600&width=1200",
      chartImage: "/placeholder.svg?height=400&width=800",
    },
    "route-optimization": {
      id: "route-optimization",
      icon: <Truck className="h-10 w-10 text-orange-500" />,
      title: "Route Optimization",
      industry: "Logistics",
      client: "International Logistics Provider",
      description:
        "Our AI-powered route optimization system analyzes traffic patterns, weather conditions, and delivery constraints in real-time.",
      challenge:
        "International Logistics Provider was facing increasing fuel costs, delivery delays, and inefficient vehicle utilization across their global delivery network. Traditional route planning methods couldn't account for real-time conditions or optimize across their entire fleet.",
      solution:
        "We implemented an AI-powered route optimization system that analyzes real-time traffic data, weather conditions, delivery time windows, vehicle capacity, and driver constraints to determine the most efficient routes for their entire fleet.",
      implementation: [
        "Developed real-time data integration for traffic and weather",
        "Created dynamic route optimization algorithms",
        "Built a driver mobile application with turn-by-turn navigation",
        "Implemented a fleet management dashboard for dispatchers",
        "Designed a performance analytics system for continuous improvement",
      ],
      results: [
        "Reduced fuel consumption by 18%",
        "Decreased delivery times by 23%",
        "Improved vehicle utilization by 15%",
        "Enhanced customer satisfaction with on-time deliveries",
      ],
      testimonial: {
        quote:
          "The route optimization solution has transformed our logistics operations. We've seen significant reductions in fuel consumption and delivery times, while improving our ability to meet customer delivery windows. The system's ability to adapt to real-time conditions has been a game-changer for our business.",
        author: "Thomas Lee",
        title: "VP of Operations, International Logistics Provider",
      },
      date: "January 2024",
      tags: ["AI", "Optimization", "Logistics", "Transportation"],
      image: "/placeholder.svg?height=600&width=1200",
      chartImage: "/placeholder.svg?height=400&width=800",
    },
  }

  const caseStudy = caseStudies[caseStudyId as keyof typeof caseStudies]

  if (!caseStudy) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center">
        <div className="container px-4 md:px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">Case Study Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The case study you&#39;re looking for doesn&#39;t exist or has been moved.
          </p>
          <Link href="/case-studies">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Case Studies
            </Button>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="flex min-h-screen flex-col items-center">
      <section className="w-full py-20 bg-slate-50 dark:bg-slate-950">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <Link href="/case-studies" className="flex items-center text-primary hover:underline mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Case Studies
            </Link>
            <Badge className="mb-2">{caseStudy.industry}</Badge>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-2"
            >
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">{caseStudy.title}</h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">{caseStudy.description}</p>
            </motion.div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Published: {caseStudy.date}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12">
        <div className="container px-4 md:px-6">
          <div className="relative rounded-xl overflow-hidden mb-12">
            <Image
              src={caseStudy.image || "/placeholder.svg"}
              alt={caseStudy.title}
              width={1200}
              height={600}
              className="object-cover w-full h-[400px] md:h-[500px]"
            />
          </div>

          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid gap-12 md:grid-cols-3"
          >
            <motion.div variants={itemVariants} className="md:col-span-2 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter">The Challenge</h2>
                <p className="text-muted-foreground text-lg">{caseStudy.challenge}</p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter">Our Solution</h2>
                <p className="text-muted-foreground text-lg">{caseStudy.solution}</p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter">Implementation</h2>
                <ul className="space-y-2">
                  {caseStudy.implementation.map((step, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                      <p className="text-muted-foreground">{step}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter">Results</h2>
                <div className="grid gap-6 md:grid-cols-2">
                  {caseStudy.results.map((result, index) => (
                    <div
                      key={index}
                      className="p-6 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800"
                    >
                      <div className="flex items-center gap-4">
                        {index % 2 === 0 ? (
                          <TrendingUp className="h-8 w-8 text-green-500" />
                        ) : (
                          <BarChart3 className="h-8 w-8 text-purple-500" />
                        )}
                        <p className="text-lg font-medium">{result}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter">Impact Visualization</h2>
                <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                  <Image
                    src={caseStudy.chartImage || "/placeholder.svg"}
                    alt="Results chart"
                    width={800}
                    height={400}
                    className="object-cover w-full"
                  />
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  Performance metrics before and after implementation
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-8">
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-800 sticky top-20">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Client</h3>
                    <p className="text-muted-foreground">{caseStudy.client}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Industry</h3>
                    <p className="text-muted-foreground">{caseStudy.industry}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {caseStudy.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="bg-slate-100 dark:bg-slate-800">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Testimonial</h3>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <p className="italic text-muted-foreground mb-4">&#34;{caseStudy.testimonial.quote}&#34;</p>
                      <div>
                        <p className="font-medium">{caseStudy.testimonial.author}</p>
                        <p className="text-sm text-muted-foreground">{caseStudy.testimonial.title}</p>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                    Request a Similar Solution
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="w-full py-20 bg-slate-50 dark:bg-slate-950">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">Ready to Transform Your Business?</h2>
            <p className="text-muted-foreground text-lg">
              Let&#39;s discuss how our AI solutions can help your organization achieve similar results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
              >
                Schedule a Consultation
              </Button>
              <Link href="/case-studies">
                <Button size="lg" variant="outline">
                  Explore More Case Studies
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
