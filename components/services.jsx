import { Card, CardContent } from "@/components/ui/card"
import { Lightbulb, Frame, Signpost, Eye, Sparkles, Building2 } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: Lightbulb,
      title: "LED Acrylic Letter",
      description: "Premium illuminated signage with vibrant LED lighting and durable acrylic construction",
      features: ["Energy efficient", "Weather resistant", "Custom designs"],
    },
    {
      icon: Frame,
      title: "Retro Redium Board",
      description: "Classic signage solutions with modern printing techniques for lasting impact",
      features: ["Eco-solvent printing", "Durable materials", "High resolution"],
    },
    {
      icon: Sparkles,
      title: "Vinyl/Branding",
      description: "Professional vinyl graphics and complete branding solutions for your business",
      features: ["Vehicle wraps", "Wall graphics", "Brand identity"],
    },
    {
      icon: Eye,
      title: "One Way Vision",
      description: "Perforated window graphics offering privacy while maintaining visibility",
      features: ["See-through design", "UV protection", "Easy installation"],
    },
    {
      icon: Signpost,
      title: "Glow Sign Board",
      description: "Eye-catching illuminated signage that shines bright day and night",
      features: ["24/7 visibility", "Low maintenance", "Custom colors"],
    },
    {
      icon: Building2,
      title: "Hoarding/Unipole",
      description: "Large-format outdoor advertising solutions for maximum brand exposure",
      features: ["Prime locations", "High visibility", "Weather proof"],
    },
  ]

  return (
    <section id="services" className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6 mb-20">
          <div className="inline-block">
            <span className="text-sm font-semibold tracking-widest uppercase bg-primary/10 text-primary px-4 py-2 rounded-full">
              Digital Eco Solvent Printing & Vinyl Works
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold font-sans text-balance">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Professional printing, signage, and branding solutions for businesses in Katihar and beyond
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-2 overflow-hidden hover:border-primary/50"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-sans mb-2">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                </div>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="text-sm flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
