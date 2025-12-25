export function Gallery() {
  const projects = [
    {
      title: "Glow Sign Board",
      category: "LED Acrylic Letter",
      image: "/images/glow-1.jpg",
    },
    {
      title: "Vinyl Cutting Work",
      category: "Vinyl/Branding",
      image: "/images/retro-2.jpg",
    },
    {
      title: "Flex Banner Design",
      category: "Digital Printing",
      image: "/images/maxresdefault.jpg",
    },
    {
      title: "Retro Reflective Board",
      category: "Retro Redium Board",
      image: "/images/retro-1.jpg",
    },
    {
      title: "Welcome Banner",
      category: "Flex Printing",
      image: "/images/welcome.jpg",
    },
    {
      title: "Vehicle Branding",
      category: "Vinyl Application",
      image: "/images/sign-2.webp",
    },
  ]

  return (
    <section id="gallery" className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6 mb-20">
          <div className="inline-block">
            <span className="text-sm font-semibold tracking-widest uppercase bg-primary/10 text-primary px-4 py-2 rounded-full">
              Portfolio
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold font-serif text-balance">Our Work Gallery</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Showcasing our expertise in digital printing, signage, and branding solutions
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl bg-muted">
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6 text-white w-full">
                  <div className="text-sm font-semibold tracking-wide uppercase mb-2 opacity-90">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-bold font-serif">{project.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
