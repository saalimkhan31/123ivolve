"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/badge"
import { ArrowRight, Factory, CreditCard, GraduationCap, ShoppingBag, Stethoscope, Truck } from "lucide-react"
import PageHeader from "@/components/page-header"
import Link from "next/link"

export default function CaseStudiesPage() {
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

  // const industries = ["All", "Manufacturing", "Finance", "Education", "Retail", "Healthcare", "Logistics"]
  const [selectedIndustry, setSelectedIndustry] = useState("All")

  const caseStudies = [
    {
      id: "predictive-maintenance",
      icon: <Factory className="h-10 w-10 text-purple-500" />,
      title: "Predictive Maintenance",
      industry: "Manufacturing",
      client: "Global Manufacturing Corp",
      description:
        "Our AI system analyzes equipment sensor data to predict failures before they occur, scheduling maintenance only when needed.",
      results: [
        "Reduced downtime by 40%",
        "Saved $10M annually in maintenance costs",
        "Extended equipment lifespan by 25%",
        "Improved production efficiency by 15%",
      ],
      tags: ["AI", "IoT", "Predictive Analytics"],
      featured: true,
    },
    {
      id: "fraud-detection",
      icon: <CreditCard className="h-10 w-10 text-cyan-500" />,
      title: "Fraud Detection",
      industry: "Finance",
      client: "International Banking Group",
      description:
        "Our machine learning models analyze transaction patterns in real-time to identify and prevent fraudulent activities.",
      results: [
        "Reduced fraud by 60% using real-time analytics",
        "Saved $25M in potential fraud losses",
        "Decreased false positives by 35%",
        "Improved customer trust and satisfaction",
      ],
      tags: ["Machine Learning", "Real-time Analytics", "Security"],
      featured: true,
    },
    {
      id: "personalized-learning",
      icon: <GraduationCap className="h-10 w-10 text-pink-500" />,
      title: "Personalized Learning",
      industry: "Education",
      client: "EdTech Innovations",
      description:
        "Our adaptive learning platform uses AI to customize educational content based on each student's learning style and progress.",
      results: [
        "Improved student performance by 30%",
        "Increased course completion rates by 45%",
        "Reduced learning time by 25%",
        "Enhanced student engagement and satisfaction",
      ],
      tags: ["AI", "Personalization", "EdTech"],
      featured: true,
    },
    {
      id: "inventory-optimization",
      icon: <ShoppingBag className="h-10 w-10 text-indigo-500" />,
      title: "Inventory Optimization",
      industry: "Retail",
      client: "Global Retail Chain",
      description:
        "Our AI-powered inventory management system predicts demand patterns and optimizes stock levels across multiple locations.",
      results: [
        "Reduced inventory costs by 22%",
        "Decreased stockouts by 35%",
        "Improved inventory turnover by 28%",
        "Enhanced customer satisfaction with product availability",
      ],
      tags: ["AI", "Demand Forecasting", "Supply Chain"],
      featured: false,
    },
    {
      id: "patient-risk-prediction",
      icon: <Stethoscope className="h-10 w-10 text-green-500" />,
      title: "Patient Risk Prediction",
      industry: "Healthcare",
      client: "Regional Healthcare Network",
      description:
        "Our predictive analytics solution identifies patients at high risk of readmission, enabling proactive interventions.",
      results: [
        "Reduced readmission rates by 32%",
        "Saved $8M in annual healthcare costs",
        "Improved patient outcomes and quality of care",
        "Enhanced resource allocation efficiency",
      ],
      tags: ["Healthcare Analytics", "Predictive Modeling", "Patient Care"],
      featured: false,
    },
    {
      id: "route-optimization",
      icon: <Truck className="h-10 w-10 text-orange-500" />,
      title: "Route Optimization",
      industry: "Logistics",
      client: "International Logistics Provider",
      description:
        "Our AI-powered route optimization system analyzes traffic patterns, weather conditions, and delivery constraints in real-time.",
      results: [
        "Reduced fuel consumption by 18%",
        "Decreased delivery times by 23%",
        "Improved vehicle utilization by 15%",
        "Enhanced customer satisfaction with on-time deliveries",
      ],
      tags: ["AI", "Optimization", "Logistics"],
      featured: false,
    },
  ]

  const filteredCaseStudies =
    selectedIndustry === "All" ? caseStudies : caseStudies.filter((study) => study.industry === selectedIndustry)

  return (
    <main className="flex min-h-screen flex-col items-center">
      <PageHeader
        title="Case Studies"
        description="Real-world examples of how our AI solutions drive business value"
        gradient="from-cyan-500 via-purple-500 to-pink-500"
      />

      <section className="w-full py-20">
        <div className="container px-4 md:px-6">
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-12"
          >
            <motion.div variants={itemVariants} className="text-center space-y-4 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">AI Success Stories Across Industries</h2>
              <p className="text-muted-foreground text-lg">
                Explore how our AI and data analytics solutions have helped organizations overcome challenges, seize
                opportunities, and achieve measurable results.
              </p>
            </motion.div>

            {/* <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 md:gap-4 mt-10">
              {industries.map((industry) => (
                <Button
                  key={industry}
                  variant={selectedIndustry === industry ? "default" : "outline"}
                  onClick={() => setSelectedIndustry(industry)}
                  className={
                    selectedIndustry === industry
                      ? "bg-primary hover:bg-primary/90"
                      : "hover:bg-primary/10 hover:text-primary"
                  }
                >
                  {industry}
                </Button>
              ))}
            </motion.div> */}

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-20">
              {filteredCaseStudies?.map((study) => (
                <motion.div key={study.id} variants={itemVariants}>
                  <Card className="h-full border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center gap-4">
                      <div className="p-2 rounded-full bg-slate-100 dark:bg-slate-800">{study.icon}</div>
                      <div>
                        <CardTitle>{study.title}</CardTitle>
                        <CardDescription>{study.industry}</CardDescription>
                      </div>
                      {study.featured && (
                        <Badge className="ml-auto bg-gradient-to-r from-purple-500 to-pink-500">Featured</Badge>
                      )}
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Client:</p>
                        <p className="font-medium">{study.client}</p>
                      </div>
                      <p className="text-muted-foreground">{study.description}</p>
                      <div>
                        <p className="text-sm font-medium mb-2">Key Results:</p>
                        <ul className="space-y-1">
                          {study.results.map((result, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm">
                              <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {study.tags.map((tag, idx) => (
                          <Badge key={idx} variant="outline" className="bg-slate-100 dark:bg-slate-800">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Link href={`/case-studies/${study.id}`} className="w-full">
                        <Button className="w-full">
                          Read Full Case Study
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>

            {filteredCaseStudies.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No case studies found for this industry.</p>
                <Button variant="outline" onClick={() => setSelectedIndustry("All")} className="mt-4">
                  View All Case Studies
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="w-full py-20 bg-slate-50 dark:bg-slate-950">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">Our Approach to Success</h2>
              <p className="text-muted-foreground text-lg">
                We follow a proven methodology to ensure that our AI solutions deliver measurable business value.
              </p>

              <div className="space-y-6 mt-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center text-purple-600 dark:text-purple-300 font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Define Clear Objectives</h3>
                    <p className="text-muted-foreground">
                      We start by understanding your business goals and defining clear, measurable objectives for the AI
                      solution.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-cyan-100 dark:bg-cyan-900 flex items-center justify-center text-cyan-600 dark:text-cyan-300 font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Data-Driven Insights</h3>
                    <p className="text-muted-foreground">
                      We analyze your data to uncover insights and identify opportunities for AI to create value.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-pink-100 dark:bg-pink-900 flex items-center justify-center text-pink-600 dark:text-pink-300 font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Iterative Development</h3>
                    <p className="text-muted-foreground">
                      We use agile methodologies to develop and refine AI solutions, ensuring they deliver value at each
                      stage.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-300 font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Continuous Improvement</h3>
                    <p className="text-muted-foreground">
                      We continuously monitor and optimize our solutions to ensure they adapt to changing business needs
                      and deliver ongoing value.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-3xl blur-xl"></div>
              <div className="relative bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8 border border-slate-200 dark:border-slate-800">
                <h3 className="text-2xl font-bold mb-6">Client Testimonials</h3>
                <div className="space-y-6">
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="italic text-muted-foreground mb-4">
                    &#34;The AI solution developed by AI Innovate has transformed our maintenance operations, resulting in
                      significant cost savings and improved equipment reliability.&#34;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center text-purple-600 dark:text-purple-300 font-bold">
                        JD
                      </div>
                      <div>
                        <p className="font-medium">John Doe</p>
                        <p className="text-sm text-muted-foreground">CTO, Global Manufacturing Corp</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="italic text-muted-foreground mb-4">
                    &#34;The fraud detection system has not only saved us millions in potential losses but has also
                      improved our customer experience by reducing false positives.&#34;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-900 flex items-center justify-center text-cyan-600 dark:text-cyan-300 font-bold">
                        JS
                      </div>
                      <div>
                        <p className="font-medium">Jane Smith</p>
                        <p className="text-sm text-muted-foreground">Head of Security, International Banking Group</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-20">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">Ready to Create Your Success Story?</h2>
            <p className="text-muted-foreground text-lg">
              Let&#39;s discuss how our AI solutions can help your organization achieve its goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
              >
                Schedule a Consultation
              </Button>
              <Button size="lg" variant="outline">
                View More Case Studies
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
