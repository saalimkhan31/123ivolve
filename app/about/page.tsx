import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
import { Scale, Target, Eye, Users, Award, Globe, Clock } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
// import DSC07342scaled from "../../assets/DSC07342scaled.jpg"
import newbaner from "../../assets/newbaner.jpg"
import DSC07229scaled from "../../assets/DSC07229scaled.jpg"

export default function AboutPage() {
  const values = [
    {
      icon: <Scale className="h-8 w-8" />,
      title: "Integrity",
      description: "We uphold the highest ethical standards in all our legal practices and client relationships.",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Excellence",
      description: "We strive for excellence in every case, delivering superior legal solutions and outcomes.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Client Focus",
      description: "Our clients' success is our priority. We provide personalized attention to every case.",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Innovation",
      description: "We embrace modern legal practices while respecting traditional legal principles.",
    },
  ]

  const focusAreas = [
    "UAE Federal and Local Laws",
    "International Trade Regulations",
    "Intellectual Property Rights",
    "Corporate and Commercial Law",
    "Real Estate and Property Law",
    "Family and Personal Status Law",
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="bg-cover bg-center text-white py-16 lg:py-24"
        style={{ backgroundImage: `url(${newbaner.src})` }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* <Badge className="mb-6 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2">About Our Firm</Badge> */}
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">About Us</h1>
            {/* <h1 className="text-4xl lg:text-5xl font-bold mb-6">Leading Legal Excellence in the UAE</h1> */}
            {/* <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Mohammed Al Kheyaili Advocates & Legal Consultants has been at the forefront of legal services in Dubai,
              providing comprehensive legal solutions with unwavering commitment to our clients&apos; success.
            </p> */}
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                Your Trusted Legal Partner in Dubai
              </h2>
              <p className="text-lg text-gray-600 mb-6 text-justify">

                Our Dubai & Sharjah law firms advise national and multinational corporations, financial institutions, insurance and banking clients on matters ranging from day to day business decisions to the most complex and challenging business transactions.

              </p>
              <p className="text-lg text-gray-600 mb-8 text-justify">
                Our lawyers provides high quality and expertly legal counsel in all areas of law including corporate law, commercial law, Dubai and Sharjah real estate law, construction and engineering, banking and finance, insurance and reinsurance, marine, aviation trade and energy law.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-amber-600" />
                  <span className="text-gray-700">Years of Experience</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-6 w-6 text-amber-600" />
                  <span className="text-gray-700">Expert Legal Team</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="h-6 w-6 text-amber-600" />
                  <span className="text-gray-700">International Reach</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="h-6 w-6 text-amber-600" />
                  <span className="text-gray-700">Proven Track Record</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src={DSC07229scaled.src}
                alt="Law firm office"
                width={600}
                height={500}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <Target className="h-6 w-6 text-amber-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed text-justify">
                  To provide exceptional legal services that exceed our clients&apos; expectations while upholding the
                  highest standards of professional integrity. We are committed to delivering practical, cost-effective
                  solutions that protect our clients&apos; interests and help them achieve their goals within the UAE legal
                  framework.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <Eye className="h-6 w-6 text-amber-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed text-justify">
                  To be recognized as the leading law firm in the UAE, known for our expertise, innovation, and
                  unwavering commitment to client success. We envision a future where our legal services contribute to
                  the growth and prosperity of businesses and individuals throughout the region.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These fundamental principles guide everything we do and shape our approach to legal practice.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-600 rounded-full mb-4 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of Focus Section */}
      <section className="py-16 lg:py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Areas of Legal Focus</h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                We specialize in key areas of UAE law, ensuring comprehensive coverage of our clients&apos; legal needs.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {focusAreas.map((area, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-slate-800 rounded-lg">
                  <div className="w-2 h-2 bg-amber-400 rounded-full flex-shrink-0"></div>
                  <span className="text-gray-200">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-amber-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Work with Our Expert Team?</h2>
            <p className="text-xl mb-8 opacity-90">
              Meet our experienced legal professionals and discover how we can help you achieve your legal objectives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="bg-white text-amber-600 hover:bg-gray-100">
                <Link href="/team">Meet Our Team</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
className="bg-white text-amber-600 hover:bg-gray-100"
              >
                <Link href="/contact">Contact Us Today</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
