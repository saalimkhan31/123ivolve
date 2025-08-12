import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
import { Shield, FileText, Scale } from "lucide-react"
import Link from "next/link"
import Image from 'next/image';
import copyright from '@/assets/copyright.jpg';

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
      {/* <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 lg:py-24"> */}
      <section
        className="bg-cover bg-center text-white py-16 lg:py-24"
        style={{ backgroundImage: `url(${copyright.src})` }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* <Badge className="mb-6 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2">Copyright Law</Badge> */}
            <h1 className="text-4xl text-black lg:text-5xl font-bold mb-6">Services</h1>
          </div>


        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Copyright Law</h2>
              <p className="text-lg text-gray-600 mb-6">
                Mohamed Al Kheyaili legal consultants protects the rights of creators in their works in fine arts, publishing, entertainment, and computer software. The laws protect the owner of the work if others copy, present, or display the owners work without permission. A trademark can be anything that can distinguish goods or services (words, names, letters, integers, delineations, photos, shapes, colours, markers, or any combination of these).

                Brand law offers legal protection for erudite, cultural, dramatic or any creation to authors, computer programmers, website contrivers and other generators, generally known as “ workshop.” The law grants legal protection to their artists. A wide range of original workshop, including books, journals, music, oils, prints, puppets, armature, flicks, computer programs, videotape games and the original databases, can be defended under brand law. It simply protects the expression of a conception. Still, it doesn’t cover the idea or notion behind it. In the UAE, Brand is extended for the author’s continuance plus 50 times after death.

                For any of your copyright-related matters, please book a Free 30 Minutes Appointment and our legal consultants will be glad to assist you.
              </p>
              <Button asChild className="bg-amber-600 hover:bg-amber-700">
                {/* <Link href="/book-appointment">Schedule Consultation</Link> */}
                <Link href="#">Book Consultation</Link>
              </Button>
            </div>
            <div className="relative">
              <div className="flex justify-center">
                <Image
                  src={copyright}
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
