import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
import {
  Copyright,
  Palette,
  FileText,
  CopyrightIcon as Trademark,
  Scale,
  Globe,
  Home,
  Heart,
  TrendingDown,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"
import newbaner from "../../assets/newbaner.jpg"

export default function ServicesPage() {
  const services = [
    {
      icon: <Copyright className="h-8 w-8" />,
      title: "Copyright Law",
      description:
        "Comprehensive copyright protection, registration, and enforcement services for creative works and intellectual property.",
      features: [
        "Copyright Registration",
        "Infringement Protection",
        "Licensing Agreements",
        "Digital Rights Management",
      ],
      href: "/services/copyright-law",
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Design Law",
      description: "Protection of industrial designs, aesthetic creations, and visual elements of products and brands.",
      features: ["Design Registration", "Design Protection", "Infringement Claims", "International Filing"],
      href: "/services/design-law",
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Commercial Contracts",
      description: "Expert drafting, review, and negotiation of commercial agreements and business contracts.",
      features: ["Contract Drafting", "Agreement Review", "Negotiation Support", "Dispute Resolution"],
      href: "/services/commercial-contracts",
    },
    {
      icon: <Trademark className="h-8 w-8" />,
      title: "Trademark Law",
      description:
        "Complete trademark services including registration, protection, and enforcement in the UAE and internationally.",
      features: ["Trademark Search", "Registration Process", "Brand Protection", "Opposition Proceedings"],
      href: "/services/trademark-law",
    },
    {
      icon: <Scale className="h-8 w-8" />,
      title: "Dispute Resolution",
      description: "Professional representation in legal disputes, arbitration, and mediation proceedings.",
      features: ["Litigation Support", "Arbitration", "Mediation Services", "Settlement Negotiation"],
      href: "/services/dispute-resolution",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "International Trade",
      description:
        "Legal guidance for international business transactions, import/export regulations, and trade compliance.",
      features: ["Trade Agreements", "Import/Export Law", "Customs Compliance", "International Contracts"],
      href: "/services/international-trade",
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: "Real Estate & Property Law",
      description:
        "Comprehensive real estate legal services including property transactions, leasing, and development.",
      features: ["Property Transactions", "Lease Agreements", "Property Development", "Real Estate Disputes"],
      href: "/services/real-estate-law",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Family & Divorce",
      description: "Sensitive handling of family law matters including divorce, custody, and personal status issues.",
      features: ["Divorce Proceedings", "Child Custody", "Alimony & Support", "Marriage Contracts"],
      href: "/services/family-law",
    },
    {
      icon: <TrendingDown className="h-8 w-8" />,
      title: "Bankruptcy & Insolvency",
      description: "Expert guidance through bankruptcy proceedings, debt restructuring, and insolvency matters.",
      features: ["Bankruptcy Filing", "Debt Restructuring", "Creditor Rights", "Asset Protection"],
      href: "/services/bankruptcy-law",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      {/* <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 lg:py-24"> */}
       <section
        className="bg-cover bg-center text-white py-16 lg:py-24"
        style={{ backgroundImage: `url(${newbaner.src})` }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* <Badge className="mb-6 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2">Legal Services</Badge> */}
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Comprehensive Legal Solutions</h1>
            {/* <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our experienced legal team provides a full range of legal services tailored to meet the diverse needs of
              individuals and businesses in the UAE and beyond.
            </p> */}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Our Practice Areas</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer specialized legal expertise across multiple practice areas, ensuring comprehensive coverage of
              your legal needs with the highest standards of professional service.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-600 rounded-lg group-hover:bg-amber-600 group-hover:text-white transition-colors">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                  </div>

                  <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-3">Key Services:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-amber-600 rounded-full flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    asChild
                    variant="ghost"
                    className="text-amber-600 hover:text-amber-700 hover:bg-amber-50 mt-auto"
                  >
                    <Link href={service.href} className="flex items-center gap-2">
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Why Choose Our Legal Services?</h2>
            <p className="text-lg text-gray-600 mb-12">
              Our commitment to excellence and client satisfaction sets us apart in the legal industry.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Scale className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Expert Knowledge</h3>
                <p className="text-gray-600">
                  Deep understanding of UAE law and international legal standards with years of practical experience.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Client-Centered Approach</h3>
                <p className="text-gray-600">
                  Personalized legal solutions tailored to meet each client&apos;s unique needs and circumstances.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Comprehensive Coverage</h3>
                <p className="text-gray-600">
                  Full spectrum of legal services under one roof, ensuring seamless coordination across practice areas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-amber-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Need Legal Assistance?</h2>
            <p className="text-xl mb-8 opacity-90">
              Contact us today to discuss your legal needs. Our experienced team is ready to provide the expert guidance
              you deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="bg-white text-amber-600 hover:bg-gray-100">
                {/* <Link href="/book-appointment">Schedule Consultation</Link> */}
                <Link href="#">Schedule Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white text-amber-600 hover:bg-gray-100"
              >
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
