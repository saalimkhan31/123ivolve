"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
// import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Mail, Clock, Send, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"
import newbaner from "../../assets/newbaner.jpg"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Contact form submission:", formData)
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ name: "", email: "", phone: "", message: "" })
  }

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
            {/* <Badge className="mb-6 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2">Contact Us</Badge> */}
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Contact Us</h1>
            {/* <h1 className="text-4xl lg:text-5xl font-bold mb-6">Get in Touch with Our Legal Team</h1> */}
            {/* <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We&apos;re here to help you with your legal needs. Contact us today for professional legal advice and
              consultation. Our experienced team is ready to assist you.
            </p> */}
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Contact Information</h2>

              <div className="space-y-6 mb-8">
                <Card className="border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-amber-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2">Office Address</h3>
                        <p className="text-gray-600">
                          Office 702, Al Masaood Tower 2<br />
                          Al Maktoum Road
                          <br />
                          Dubai, United Arab Emirates
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="h-6 w-6 text-amber-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2">Phone Number</h3>
                        <p className="text-gray-600">+971 4 395 93 34</p>
                        <p className="text-sm text-gray-500 mt-1">Available during business hours</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="h-6 w-6 text-amber-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2">Email Address</h3>
                        <p className="text-gray-600">info@mkladvocates.com</p>
                        <p className="text-sm text-gray-500 mt-1">We respond within 24 hours</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="h-6 w-6 text-amber-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2">Working Hours</h3>
                        <div className="text-gray-600 space-y-1">
                          <p>Sunday - Thursday: 8:00 AM - 5:00 PM</p>
                          <p>Friday & Saturday: Off</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="font-semibold text-slate-900 mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <Button variant="outline" size="icon" className="hover:bg-amber-50 hover:border-amber-200">
                    <Facebook className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="hover:bg-amber-50 hover:border-amber-200">
                    <Twitter className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="hover:bg-amber-50 hover:border-amber-200">
                    <Linkedin className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="hover:bg-amber-50 hover:border-amber-200">
                    <Instagram className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Send className="h-5 w-5 text-amber-600" />
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        required
                        className="mt-1"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                        className="mt-1"
                        placeholder="Enter your email address"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className="mt-1"
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        required
                        className="mt-1 min-h-[120px]"
                        placeholder="Please describe your legal matter or inquiry..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-amber-600 hover:bg-amber-700"
                      disabled={!formData.name || !formData.email || !formData.message}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Additional Information */}
              <Card className="border-0 shadow-md mt-6 bg-amber-50 border-amber-200">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-amber-800 mb-3">Need Immediate Assistance?</h3>
                  <p className="text-amber-700 text-sm mb-4">
                    For urgent legal matters, please call us directly at +971 4 395 93 34 during business hours. Our
                    team is available to provide immediate consultation for time-sensitive legal issues.
                  </p>
                  <Button asChild variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-100">
                    <a href="tel:+97143959334">Call Now</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Find Our Office</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Visit us at our conveniently located office in Dubai. We&apos;re easily accessible and offer comfortable
              meeting spaces for all your legal consultations.
            </p>
          </div>

          {/* Placeholder for Google Maps */}
          <div className="bg-gray-300 rounded-lg h-96 flex items-center justify-center">
            <div className="w-full h-full relative rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d21988.545237334358!2d55.328611!3d25.257912!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5db6b455e275%3A0x920cf782d6c37e23!2sDay%20To%20Day%20-%20Dubai%2C%20Al%20Ittihad%20(DCC)!5e1!3m2!1sen!2sus!4v1750312543166!5m2!1sen!2sus"
                className="absolute top-0 left-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-gray-300">
              Don&apos;t let legal challenges overwhelm you. Contact our experienced team today and take the first step
              towards resolving your legal matters with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
                <a href="/book-appointment">Book Consultation</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-amber-600 hover:bg-amber-700"
              >
                <a href="/services">View Our Services</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
