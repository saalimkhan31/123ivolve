"use client"

import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/badge"
import { ArrowLeft, Calendar, Clock, User, Share2, Bookmark, ThumbsUp } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function BlogPostPage() {
  const params = useParams()
  const postId = params.id as string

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
  const blogPosts = {
    "future-of-ai-2025": {
      id: "future-of-ai-2025",
      title: "The Future of AI in 2025 and Beyond",
      excerpt:
        "Explore the emerging trends and technologies that will shape the AI landscape in the coming years, from generative AI to edge computing.",
      content: `
        <p>Artificial Intelligence (AI) continues to evolve at a breathtaking pace, transforming industries and reshaping how we live and work. As we look ahead to 2025 and beyond, several key trends are emerging that will define the next era of AI development and adoption.</p>
        
        <h2>1. Generative AI Goes Mainstream</h2>
        <p>Generative AI models like GPT-4 and DALL-E have captured public imagination with their ability to create human-like text, images, and even code. By 2025, we expect these technologies to become deeply integrated into creative workflows across industries.</p>
        <p>Content creation, design, and software development will be transformed as generative AI becomes a collaborative partner rather than just a tool. We'll see more sophisticated models that can understand context, maintain consistency across longer outputs, and better align with human values and intentions.</p>
        
        <h2>2. AI at the Edge</h2>
        <p>Edge computing—processing data near where it's generated rather than in centralized cloud servers—will drive the next wave of AI innovation. As devices become more powerful and AI models more efficient, we'll see sophisticated AI capabilities running directly on smartphones, IoT devices, and autonomous vehicles.

This shift will enable real-time decision making, enhance privacy by keeping sensitive data local, and reduce bandwidth requirements. Edge AI will be particularly transformative in areas like healthcare monitoring, industrial automation, and smart cities where latency and connectivity are critical concerns.

<h2>3. Explainable AI (XAI)</h2>
<p>As AI systems make more consequential decisions, the demand for transparency and explainability will grow. Explainable AI (XAI) focuses on making AI decision-making processes understandable to humans.</p>
<p>By 2025, we expect significant advances in techniques that can explain complex model behaviors without sacrificing performance. This will be crucial for AI adoption in regulated industries like healthcare, finance, and legal services, where stakeholders need to understand why specific decisions were made.</p>

<h2>4. AI for Scientific Discovery</h2>
<p>AI is increasingly being applied to accelerate scientific discovery across fields like drug development, materials science, and climate modeling. AlphaFold's breakthrough in protein structure prediction is just the beginning.</p>
<p>By 2025, we'll see AI systems that can formulate scientific hypotheses, design experiments, and interpret results, working alongside human researchers to solve complex problems at unprecedented speeds.</p>

<h2>5. Multimodal AI</h2>
<p>Current AI systems typically excel in single domains—text, images, or audio. The next generation of AI will be multimodal, seamlessly integrating different types of data and sensory inputs.</p>
<p>These systems will understand the world more holistically, enabling more natural human-computer interaction and more sophisticated problem-solving capabilities. Imagine AI assistants that can see, hear, read, and reason across these inputs simultaneously.</p>

<h2>Challenges and Considerations</h2>
<p>Despite these exciting advances, significant challenges remain. Ethical concerns around bias, privacy, and job displacement will require thoughtful approaches from technologists, policymakers, and business leaders.</p>
<p>Energy consumption is another critical issue. As AI models grow larger and more complex, their environmental footprint expands. Developing more efficient algorithms and hardware will be essential for sustainable AI growth.</p>

<h2>Conclusion</h2>
<p>The future of AI promises remarkable capabilities that will transform businesses and society. Organizations that stay informed about these trends and thoughtfully integrate AI into their strategies will be well-positioned to thrive in the coming years.</p>
<p>At AI Innovate, we're committed to helping our clients navigate this rapidly evolving landscape, ensuring they can harness the power of AI responsibly and effectively to drive innovation and growth.</p>
      `,
      category: "AI",
      author: "Dr. Sarah Johnson",
      authorTitle: "Chief Executive Officer",
      authorBio:
        "Ph.D. in Computer Science with 15+ years of experience in AI research and implementation across multiple industries.",
      authorImage: "/placeholder.svg?height=200&width=200",
      date: "April 10, 2025",
      readTime: "8 min read",
      image: "/placeholder.svg?height=600&width=1200",
      relatedPosts: ["ethical-ai-implementation", "nlp-advancements", "data-privacy-ai"],
    },
    "ethical-ai-implementation": {
      id: "ethical-ai-implementation",
      title: "Implementing Ethical AI in Your Organization",
      excerpt:
        "A comprehensive guide to developing and deploying AI systems that are fair, transparent, and respect user privacy and rights.",
      content: `
        <p>As artificial intelligence becomes increasingly integrated into business operations and decision-making processes, ensuring ethical implementation is no longer optional—it's essential. Organizations that fail to address ethical considerations risk reputational damage, legal consequences, and erosion of customer trust.</p>
        
        <h2>Why Ethical AI Matters</h2>
        <p>AI systems can inadvertently perpetuate or amplify existing biases, make decisions that affect people's lives without explanation, and raise significant privacy concerns. These issues can lead to discrimination, lack of trust, and potential regulatory violations.</p>
        <p>Implementing ethical AI isn't just about avoiding harm—it's about building better, more trustworthy systems that create sustainable value for your organization and its stakeholders.</p>
        
        <h2>Key Principles of Ethical AI</h2>
        <p>While specific ethical frameworks may vary, most emphasize these core principles:</p>
        
        <h3>1. Fairness and Non-discrimination</h3>
        <p>AI systems should treat all individuals fairly and not discriminate based on protected characteristics like race, gender, age, or disability. This requires careful attention to training data, algorithm design, and ongoing monitoring for bias.</p>
        
        <h3>2. Transparency and Explainability</h3>
        <p>Users and stakeholders should understand how AI systems make decisions, especially when those decisions significantly impact people's lives. This doesn't necessarily mean exposing proprietary algorithms, but rather providing meaningful explanations of how decisions are reached.</p>
        
        <h3>3. Privacy and Data Governance</h3>
        <p>AI development often requires large datasets, raising concerns about data collection, consent, and usage. Organizations must implement robust data governance practices that respect privacy rights and comply with relevant regulations like GDPR or CCPA.</p>
        
        <h3>4. Accountability</h3>
        <p>Clear lines of responsibility should exist for AI systems' development, deployment, and outcomes. This includes mechanisms for redress when systems cause harm or make mistakes.</p>
        
        <h3>5. Safety and Security</h3>
        <p>AI systems should be reliable, secure, and safe, with appropriate measures to prevent misuse, unauthorized access, or unintended consequences.</p>
        
        <h2>Practical Steps for Implementation</h2>
        
        <h3>1. Establish an AI Ethics Committee</h3>
        <p>Create a cross-functional team responsible for developing and enforcing ethical guidelines for AI development and use. This committee should include diverse perspectives from technical, legal, business, and ethics backgrounds.</p>
        
        <h3>2. Conduct Ethical Risk Assessments</h3>
        <p>Before developing or deploying AI systems, assess potential ethical risks and impacts. Consider who might be affected by the system, what harms could occur, and how these risks can be mitigated.</p>
        
        <h3>3. Diversify Your Teams</h3>
        <p>Teams with diverse backgrounds and perspectives are better equipped to identify potential biases and ethical concerns. Ensure your AI development teams include people with different experiences, identities, and viewpoints.</p>
        
        <h3>4. Implement Bias Detection and Mitigation</h3>
        <p>Use technical tools and methodologies to detect and address bias in data and models. This includes techniques like fairness metrics, adversarial debiasing, and counterfactual testing.</p>
        
        <h3>5. Prioritize Transparency</h3>
        <p>Document how AI systems are developed, what data they use, and how they make decisions. Create clear, accessible explanations for users and stakeholders.</p>
        
        <h3>6. Establish Ongoing Monitoring</h3>
        <p>Ethical implementation isn't a one-time effort. Continuously monitor AI systems for unexpected behaviors, emerging biases, or changing impacts as they operate in the real world.</p>
        
        <h2>Case Study: Financial Services</h2>
        <p>A leading financial institution implemented an AI-powered loan approval system that initially showed bias against certain demographic groups. By applying the principles above, they:</p>
        <ul>
          <li>Identified and addressed data biases in their training set</li>
          <li>Developed explainable models that could articulate reasons for loan decisions</li>
          <li>Implemented a human review process for edge cases</li>
          <li>Created a feedback mechanism for customers to challenge decisions</li>
        </ul>
        <p>The result was a more fair, transparent system that maintained high performance while building customer trust and ensuring regulatory compliance.</p>
        
        <h2>Conclusion</h2>
        <p>Implementing ethical AI requires commitment, resources, and ongoing attention, but the benefits far outweigh the costs. Organizations that prioritize ethical considerations will build more trustworthy, effective AI systems that create sustainable value while minimizing risks.</p>
        <p>At AI Innovate, we help organizations navigate these complex ethical considerations while developing powerful AI solutions that drive business value. Our ethical AI framework ensures that your AI initiatives align with your organizational values and meet the highest standards of fairness, transparency, and responsibility.</p>
      `,
      category: "AI",
      author: "David Okafor",
      authorTitle: "Head of AI Ethics",
      authorBio:
        "Specializes in ethical AI implementation, ensuring our solutions are fair, transparent, and respect privacy.",
      authorImage: "/placeholder.svg?height=200&width=200",
      date: "April 5, 2025",
      readTime: "12 min read",
      image: "/placeholder.svg?height=600&width=1200",
      relatedPosts: ["future-of-ai-2025", "data-privacy-ai", "ai-healthcare-case-study"],
    },
  }

  const post = blogPosts[postId as keyof typeof blogPosts]

  if (!post) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center">
        <div className="container px-4 md:px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">Blog Post Not Found</h1>
          <p className="text-muted-foreground mb-8">The article you&#39;re looking for doesn&#39;t exist or has been moved.</p>
          <Link href="/blog">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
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
            <Link href="/blog" className="flex items-center text-primary hover:underline mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
            <Badge className="mb-2">{post.category}</Badge>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-2"
            >
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">{post.title}</h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">{post.excerpt}</p>
            </motion.div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" /> {post.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" /> {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" /> {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12">
        <div className="container px-4 md:px-6">
          <div className="relative rounded-xl overflow-hidden mb-12">
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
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
            <motion.div variants={itemVariants} className="md:col-span-2">
              <div
                className="prose prose-lg dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content }}
              ></div>

              <div className="flex items-center justify-between mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="icon">
                    <ThumbsUp className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Tags:</span>
                  <Badge variant="outline">{post.category}</Badge>
                  <Badge variant="outline">Technology</Badge>
                  <Badge variant="outline">Future</Badge>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-8">
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-800 sticky top-20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src={post.authorImage || "/placeholder.svg"}
                      alt={post.author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold">{post.author}</h3>
                    <p className="text-sm text-muted-foreground">{post.authorTitle}</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-6">{post.authorBio}</p>
                <Button className="w-full">Follow Author</Button>
              </div>

              {post.relatedPosts && post.relatedPosts.length > 0 && (
                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-800">
                  <h3 className="text-lg font-semibold mb-4">Related Articles</h3>
                  <div className="space-y-4">
                    {post.relatedPosts.map((relatedPostId) => {
                      const relatedPost = blogPosts[relatedPostId as keyof typeof blogPosts]
                      if (!relatedPost) return null
                      return (
                        <Link href={`/blog/${relatedPostId}`} key={relatedPostId} className="block group">
                          <div className="flex gap-3">
                            <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                              <Image
                                src={relatedPost.image || "/placeholder.svg"}
                                alt={relatedPost.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors line-clamp-2">
                                {relatedPost.title}
                              </h4>
                              <p className="text-xs text-muted-foreground mt-1">{relatedPost.date}</p>
                            </div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}

              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-800">
                <h3 className="text-lg font-semibold mb-4">Subscribe to Our Newsletter</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get the latest insights on AI and data analytics delivered to your inbox.
                </p>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium sr-only">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="Your email address"
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-md"
                    />
                  </div>
                  <Button
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                    type="submit"
                  >
                    Subscribe
                  </Button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="w-full py-20 bg-slate-50 dark:bg-slate-950">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">Want to Learn More?</h2>
            <p className="text-muted-foreground text-lg">
              Explore how our AI solutions can help your organization stay ahead of the curve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
              >
                Schedule a Consultation
              </Button>
              <Link href="/blog">
                <Button size="lg" variant="outline">
                  Read More Articles
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
