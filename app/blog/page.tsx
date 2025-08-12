"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/badge"
import { Input } from "@/components/ui/input"
import { ArrowRight, Search, Calendar, Clock, User } from "lucide-react"
import PageHeader from "@/components/page-header"
import Link from "next/link"
import Image from "next/image"

export default function BlogPage() {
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

  const categories = [
    "All",
    "AI",
    "Machine Learning",
    "Data Analytics",
    "Industry Insights",
    "Case Studies",
    "Tutorials",
  ]
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const blogPosts = [
    {
      id: "future-of-ai-2025",
      title: "The Future of AI in 2025 and Beyond",
      excerpt:
        "Explore the emerging trends and technologies that will shape the AI landscape in the coming years, from generative AI to edge computing.",
      image: "/placeholder.svg?height=400&width=600",
      category: "AI",
      author: "Dr. Sarah Johnson",
      date: "April 10, 2025",
      readTime: "8 min read",
      featured: true,
    },
    {
      id: "ethical-ai-implementation",
      title: "Implementing Ethical AI in Your Organization",
      excerpt:
        "A comprehensive guide to developing and deploying AI systems that are fair, transparent, and respect user privacy and rights.",
      image: "/placeholder.svg?height=400&width=600",
      category: "AI",
      author: "David Okafor",
      date: "April 5, 2025",
      readTime: "12 min read",
      featured: true,
    },
    {
      id: "machine-learning-for-beginners",
      title: "Machine Learning for Beginners: A Practical Guide",
      excerpt:
        "Learn the fundamentals of machine learning and how to apply them to solve real-world problems, with code examples and case studies.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Machine Learning",
      author: "Michael Chen",
      date: "March 28, 2025",
      readTime: "15 min read",
      featured: false,
    },
    {
      id: "data-analytics-retail",
      title: "How Data Analytics is Transforming the Retail Industry",
      excerpt:
        "Discover how retailers are using data analytics to optimize inventory, personalize customer experiences, and increase sales.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Data Analytics",
      author: "Elena Rodriguez",
      date: "March 20, 2025",
      readTime: "10 min read",
      featured: false,
    },
    {
      id: "nlp-advancements",
      title: "Recent Advancements in Natural Language Processing",
      excerpt:
        "An overview of the latest breakthroughs in NLP and how they're enabling more sophisticated language understanding and generation.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Machine Learning",
      author: "Dr. Aisha Patel",
      date: "March 15, 2025",
      readTime: "11 min read",
      featured: false,
    },
    {
      id: "ai-healthcare-case-study",
      title: "Case Study: AI-Powered Diagnostics in Healthcare",
      excerpt:
        "How a leading healthcare provider improved diagnostic accuracy and patient outcomes using our AI-powered imaging solution.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Case Studies",
      author: "Robert Kim",
      date: "March 8, 2025",
      readTime: "9 min read",
      featured: false,
    },
    {
      id: "building-recommendation-system",
      title: "Tutorial: Building a Recommendation System from Scratch",
      excerpt:
        "A step-by-step guide to building a personalized recommendation system using collaborative filtering and content-based approaches.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Tutorials",
      author: "Michael Chen",
      date: "March 1, 2025",
      readTime: "18 min read",
      featured: false,
    },
    {
      id: "data-privacy-ai",
      title: "Balancing Innovation and Privacy in the Age of AI",
      excerpt:
        "Strategies for developing AI systems that drive innovation while respecting user privacy and complying with regulations.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Industry Insights",
      author: "David Okafor",
      date: "February 22, 2025",
      readTime: "7 min read",
      featured: false,
    },
  ]

  const filteredPosts = blogPosts
    .filter((post) => selectedCategory === "All" || post.category === selectedCategory)
    .filter(
      (post) =>
        searchQuery === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()),
    )

  const featuredPosts = filteredPosts.filter((post) => post.featured)
  const regularPosts = filteredPosts.filter((post) => !post.featured)

  return (
    <main className="flex min-h-screen flex-col items-center">
      <PageHeader
        title="Blog & Insights"
        description="Expert perspectives on AI, machine learning, and data analytics"
        gradient="from-purple-500 via-pink-500 to-cyan-500"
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
            <motion.div
              variants={itemVariants}
              className="flex flex-col md:flex-row gap-4 justify-between items-center"
            >
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    className={
                      selectedCategory === category
                        ? "bg-primary hover:bg-primary/90"
                        : "hover:bg-primary/10 hover:text-primary"
                    }
                  >
                    {category}
                  </Button>
                ))}
              </div>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search articles..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </motion.div>

            {featuredPosts.length > 0 && (
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
                <div className="grid gap-8 md:grid-cols-2">
                  {featuredPosts.map((post) => (
                    <Card key={post.id} className="overflow-hidden border-slate-200 dark:border-slate-800">
                      <div className="relative h-60">
                        <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-primary hover:bg-primary">{post.category}</Badge>
                        </div>
                      </div>
                      <CardHeader>
                        <CardTitle className="text-2xl">{post.title}</CardTitle>
                        <CardDescription className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" /> {post.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {post.readTime}
                          </span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{post.excerpt}</p>
                      </CardContent>
                      <CardFooter>
                        <Link href={`/blog/${post.id}`} className="w-full">
                          <Button className="w-full">
                            Read Article
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {regularPosts.length > 0 ? (
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl font-bold mb-6">Latest Articles</h2>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {regularPosts.map((post) => (
                    <Card key={post.id} className="overflow-hidden border-slate-200 dark:border-slate-800">
                      <div className="relative h-48">
                        <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-slate-800/70 hover:bg-slate-800/70 text-white">{post.category}</Badge>
                        </div>
                      </div>
                      <CardHeader>
                        <CardTitle>{post.title}</CardTitle>
                        <CardDescription className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" /> {post.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> {post.date}
                          </span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground line-clamp-3">{post.excerpt}</p>
                      </CardContent>
                      <CardFooter>
                        <Link href={`/blog/${post.id}`} className="w-full">
                          <Button variant="outline" className="w-full">
                            Read Article
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No articles found matching your criteria.</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory("All")
                    setSearchQuery("")
                  }}
                  className="mt-4"
                >
                  Reset Filters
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
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">Subscribe to Our Newsletter</h2>
              <p className="text-muted-foreground text-lg">
                Stay updated with the latest insights, trends, and news in AI and data analytics. We send a curated
                newsletter twice a month.
              </p>

              <div className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 mt-6">
                <form className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="first-name" className="text-sm font-medium">
                        First Name
                      </label>
                      <Input id="first-name" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="last-name" className="text-sm font-medium">
                        Last Name
                      </label>
                      <Input id="last-name" placeholder="Doe" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email Address
                    </label>
                    <Input id="email" type="email" placeholder="john.doe@example.com" />
                  </div>
                  <Button
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                    type="submit"
                  >
                    Subscribe Now
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    By subscribing, you agree to our Privacy Policy and Terms of Service.
                  </p>
                </form>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl blur-xl"></div>
              <div className="relative bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8 border border-slate-200 dark:border-slate-800">
                <h3 className="text-2xl font-bold mb-6">Popular Topics</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center text-purple-600 dark:text-purple-300">
                      <span className="text-lg font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Generative AI</h4>
                      <p className="text-sm text-muted-foreground">
                        Exploring the capabilities and applications of generative AI models.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-900 flex items-center justify-center text-cyan-600 dark:text-cyan-300">
                      <span className="text-lg font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Ethical AI</h4>
                      <p className="text-sm text-muted-foreground">
                        Building AI systems that are fair, transparent, and respect human rights.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-pink-100 dark:bg-pink-900 flex items-center justify-center text-pink-600 dark:text-pink-300">
                      <span className="text-lg font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-medium">AI for Business</h4>
                      <p className="text-sm text-muted-foreground">
                        Practical applications of AI to solve real business challenges.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
