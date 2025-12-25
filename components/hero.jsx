"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const sliderImages = ["/images/new-board.jpg", "/images/ms-frame-flex-board.jpg", "/images/unnamed.jpg"]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [sliderImages.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length)
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        {sliderImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={image || "/placeholder.svg"} alt={`Banner ${index + 1}`} className="w-full h-full object-cover" />
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60"></div>
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {sliderImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide ? "bg-primary w-8" : "bg-background/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-sm font-semibold tracking-widest uppercase bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20">
                  Digital Eco Solvent Printing & Vinyl Works
                </span>
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance">
                <span className="block font-serif text-foreground">SARFARAZ</span>
                <span className="block font-serif text-primary">ART</span>
              </h1>
              <p className="text-xl md:text-2xl text-foreground/80 max-w-xl text-pretty">
                Professional signage, printing, and branding solutions in Katihar, Bihar. Transform your business with
                striking visuals.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg group" asChild>
                <a href="#gallery">
                  Explore Gallery
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg bg-background/50 backdrop-blur-sm" asChild>
                <a href="#contact">Contact Us</a>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 max-w-md">
              <div>
                <div className="text-4xl font-bold font-serif text-primary">15+</div>
                <div className="text-sm text-foreground/70 mt-1">Years</div>
              </div>
              <div>
                <div className="text-4xl font-bold font-serif text-primary">500+</div>
                <div className="text-sm text-foreground/70 mt-1">Artworks</div>
              </div>
              <div>
                <div className="text-4xl font-bold font-serif text-primary">200+</div>
                <div className="text-sm text-foreground/70 mt-1">Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
