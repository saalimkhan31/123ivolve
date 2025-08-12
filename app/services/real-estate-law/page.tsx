import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
import { Shield, FileText, Scale } from "lucide-react"
import Link from "next/link"
import Image from 'next/image';
import real from '@/assets/real.jpg';


export default function CopyrightLawPage() {
  // const services = [
  //   "Copyright Registration and Filing",
  //   "Copyright Infringement Protection",
  //   "Licensing Agreement Drafting",
  //   "Digital Rights Management",
  //   "Copyright Dispute Resolution",
  //   "International Copyright Protection",
  // ]

  const faqs = [
    {
      question: "What can be protected by copyright in the UAE?",
      answer:
        "In the UAE, copyright protects original literary, artistic, and scientific works including books, articles, computer programs, musical compositions, artistic works, and audiovisual productions.",
    },
    {
      question: "How long does copyright protection last?",
      answer:
        "Copyright protection in the UAE generally lasts for the lifetime of the author plus 50 years after their death. For corporate works, protection lasts for 50 years from first publication.",
    },
    {
      question: "Do I need to register my copyright in the UAE?",
      answer:
        "While copyright exists automatically upon creation, registration provides additional legal benefits and stronger protection in case of disputes or infringement claims.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="bg-cover bg-center text-white py-16 lg:py-24"
        style={{ backgroundImage: `url(${real.src})`,objectFit:'fill' }}
      >  
      <div className="container mx-auto px-4">
          {/* <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2">Copyright Law</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Comprehensive Copyright Protection Services</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Protect your creative works and intellectual property with our expert copyright law services. We provide
              comprehensive copyright protection, registration, and enforcement in the UAE and internationally.
            </p>
          </div> */}
          <div className="max-w-4xl mx-auto text-center">
            {/* <Badge className="mb-6 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2">Copyright Law</Badge> */}
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Services</h1>
          </div>


        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Real Estate & Property Law
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Our areas of property expertise: As one of the leading law firms in Dubai and operating throughout the UAE, we affect a good range of property issues, like property acquisitions, claims, due diligence, and more. Some of the various areas our land lawyers have expertise in include:
              </p>
              <ul className="pl-6 space-y-2">
                <li className="relative pl-2 text-gray-700 text-base leading-relaxed before:content-['•'] before:absolute before:left-0 before:text-orange-500 before:text-lg">
                  <span className="font-semibold text-black">Acquisitions and real estate disposals</span> – Involving the buying and selling of residential and commercial property assets.
                </li>
                <li className="relative pl-2 text-gray-700 text-base leading-relaxed before:content-['•'] before:absolute before:left-0 before:text-orange-500 before:text-lg">
                  <span className="font-semibold text-black">
                    Asset management services
                  </span> 
                    – Providing a portfolio of professional asset management services for residential and commercial operators.
                </li>
                <li className="relative pl-2 text-gray-700 text-base leading-relaxed before:content-['•'] before:absolute before:left-0 before:text-orange-500 before:text-lg">
                  <span className="font-semibold text-black">
                    Commercial real estate projects </span> – Full commercial property and real estate management, with specialisms in UAE and international property law.
                 
                </li>
                <li className="relative pl-2 text-gray-700 text-base leading-relaxed before:content-['•'] before:absolute before:left-0 before:text-orange-500 before:text-lg">
                  <span className="font-semibold text-black">
                    Cross-border property issues </span>  – The legal aspects of cross-border investments and negotiations for sale or disposal.
                   
                </li>
                <li className="relative pl-2 text-gray-700 text-base leading-relaxed before:content-['•'] before:absolute before:left-0 before:text-orange-500 before:text-lg">
                  <span className="font-semibold text-black">
                    Landlords and leasing agreements </span>– Supplying landlords with legal advice and support, such as during tenancy disputes, drafting tenancy agreements, or when pursuing rental arrears.
                  
                </li>
                <li className="relative pl-2 text-gray-700 text-base leading-relaxed before:content-['•'] before:absolute before:left-0 before:text-orange-500 before:text-lg">
                  <span className="font-semibold text-black">
                    Planning and development </span>– In-depth legal support for planning and development applications. Including disputes and appeals.
                  
                </li>
                <li className="relative pl-2 text-gray-700 text-base leading-relaxed before:content-['•'] before:absolute before:left-0 before:text-orange-500 before:text-lg">
                  <span className="font-semibold text-black">
                    Residential property disputes  </span> – Incorporating disputes concerning residential property, such as borders, ownership, and extensions.
                     
                </li>
              </ul>

              <p className="text-lg text-gray-600 mt-6 mb-6">
                Professional, efficient property support when conducting real estate and property law services, Mohammed Al Kheyaili law firm places great emphasis on satisfying the needs and requirements of every client we serve. We conduct our activities with great professionalism while maintaining a friendly, approachable manner. Whether representing clients at arbitration courts or making an appeal, we keep clients updated and supported every step of the way.

                For any of your real estate-related matters, please book a Free 30 Minutes Appointment and our legal consultants will be glad to assist you.
              </p>
              <Button asChild className="bg-amber-600 hover:bg-amber-700">
                {/* <Link href="/book-appointment">Schedule Consultation</Link> */}
                <Link href="#">Book Consultation</Link>
              </Button>
            </div>
            <div className="relative">
              <div className="flex justify-center">
                <Image
                  src={real}
                  alt="Copyright Illustration"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>

              {/* <Card className="border-0 shadow-xl">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                      <Copyright className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">Copyright Protection</h3>
                      <p className="text-gray-600">Comprehensive legal protection for your creative works</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {services.map((service, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{service}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card> */}
            </div>
          </div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Our Copyright Law Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer a complete range of copyright law services to protect and enforce your intellectual property
              rights.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Copyright Registration</h3>
                <p className="text-gray-600 mb-4">
                  Complete copyright registration services including application preparation, filing, and follow-up with
                  UAE authorities.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Application preparation and filing</li>
                  <li>• Documentation review</li>
                  <li>• Official correspondence handling</li>
                  <li>• Certificate procurement</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Infringement Protection</h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive protection against copyright infringement including detection, enforcement, and legal
                  action.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Infringement monitoring</li>
                  <li>• Cease and desist letters</li>
                  <li>• Legal enforcement actions</li>
                  <li>• Damages recovery</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <Scale className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Licensing Agreements</h3>
                <p className="text-gray-600 mb-4">
                  Expert drafting and negotiation of copyright licensing agreements to monetize your creative works.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• License agreement drafting</li>
                  <li>• Terms negotiation</li>
                  <li>• Royalty structures</li>
                  <li>• Contract enforcement</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-gray-600">Common questions about copyright law and our services</p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="border-0 shadow-md">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-3">{faq.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="py-16 lg:py-24 bg-amber-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Protect Your Creative Works Today</h2>
            <p className="text-xl mb-8 opacity-90">
              Don&apos;t let your creative works go unprotected. Contact our copyright law experts today and secure
              comprehensive protection for your intellectual property.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="bg-white text-amber-600 hover:bg-gray-100">
                <Link href="/book-appointment">Book Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-amber-600"
              >
                <Link href="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  )
}
