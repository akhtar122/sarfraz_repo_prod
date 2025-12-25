import { Card } from "@/components/ui/card"

export function About() {
  const features = [
    {
      label: "Digital Printing",
      description: "High-quality eco-solvent",
      color: "bg-primary/10 text-primary",
    },
    {
      label: "Vinyl Works",
      description: "Premium materials",
      color: "bg-chart-1/10 text-chart-1",
    },
    {
      label: "Custom Design",
      description: "Tailored solutions",
      color: "bg-chart-4/10 text-chart-4",
    },
    {
      label: "Fast Delivery",
      description: "Quick turnaround",
      color: "bg-chart-5/10 text-chart-5",
    },
  ]

  return (
    <section id="about" className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center space-y-6 mb-20">
          <div className="inline-block">
            <span className="text-sm font-semibold tracking-widest uppercase bg-primary/10 text-primary px-4 py-2 rounded-full">
              About Us
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold font-serif text-balance">Digital Printing Excellence</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Based in Katihar, Bihar, Sarfaraz Art specializes in digital eco-solvent printing and vinyl works,
            delivering professional signage solutions with precision and creativity.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 text-center border-2 hover:shadow-lg transition-shadow">
              <div className={`inline-block px-4 py-2 rounded-lg ${feature.color} font-bold text-lg mb-3`}>
                {feature.label}
              </div>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        <Card className="p-8 md:p-12 bg-primary/5 border-2">
          <div className="max-w-3xl mx-auto space-y-6 text-center">
            <p className="text-lg leading-relaxed text-foreground">
              At Sarfaraz Art, we combine cutting-edge digital printing technology with creative expertise to bring your
              vision to life. From LED acrylic letters to large format hoardings, we handle projects of all scales with
              the same dedication to quality and detail.
            </p>
            <p className="text-lg leading-relaxed text-foreground">
              Our eco-solvent printing ensures vibrant, long-lasting colors while being environmentally responsible.
              Whether you need eye-catching signage, durable vinyl branding, or custom display solutions, we deliver
              results that make your business stand out.
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}
