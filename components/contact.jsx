"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Thank you for your message! We will get back to you soon.")
    setFormData({ name: "", email: "", phone: "", message: "" })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-16 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-6 mb-20">
          <div className="inline-block">
            <span className="text-sm font-semibold tracking-widest uppercase bg-primary/10 text-primary px-4 py-2 rounded-full">
              Let's Connect
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold font-serif text-balance">Get In Touch</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Interested in commissioning artwork or learning more about our services? We'd love to hear from you
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-sans text-2xl">Contact Information</CardTitle>
                <CardDescription className="font-mono">Reach out to us through any of these channels</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold font-sans mb-1">Location</div>
                    <div className="text-sm text-muted-foreground font-mono">
                      Choudhary Mohalla, Hariganj Chowk, Katihar
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary text-secondary-foreground flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold font-sans mb-1">Phone</div>
                    <div className="text-sm text-muted-foreground font-mono">7488647962</div>
                    <div className="text-sm text-muted-foreground font-mono">06452 243078</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent text-accent-foreground flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold font-sans mb-1">Email</div>
                    <div className="text-sm text-muted-foreground font-mono">sarfarazartktr@gmail.com</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <p className="font-mono leading-relaxed">
                  "Great design is not just what looks good. It's about creating visual communication that works for
                  your business. We bring your brand to life with quality printing and innovative signage solutions."
                </p>
                <p className="mt-4 font-sans font-semibold">- Sarfaraz Art</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-sans text-2xl">Send Us a Message</CardTitle>
              <CardDescription className="font-mono">
                Fill out the form below and we'll respond within 24 hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="text-sm font-medium font-mono mb-2 block">
                    Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="font-mono"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="text-sm font-medium font-mono mb-2 block">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="font-mono"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="text-sm font-medium font-mono mb-2 block">
                    Phone
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="font-mono"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="text-sm font-medium font-mono mb-2 block">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your inquiry or project..."
                    rows={5}
                    className="font-mono resize-none"
                  />
                </div>

                <Button type="submit" className="w-full text-lg" size="lg">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
