import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4 lg:col-span-2">
            <h3 className="text-3xl font-bold font-sans tracking-tight">
              SARFARAZ <span className="text-primary">ART</span>
            </h3>
            <p className="text-sm opacity-80 leading-relaxed max-w-md">
              Digital Eco Solvent Printing & Vinyl Works - Your trusted partner for professional signage, branding, and
              printing solutions in Katihar, Bihar.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold font-sans">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#home" className="hover:opacity-100 hover:text-primary transition-all">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:opacity-100 hover:text-primary transition-all">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:opacity-100 hover:text-primary transition-all">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:opacity-100 hover:text-primary transition-all">
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold font-sans">Contact Us</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>Choudhary Mohalla, Hariganj Chowk, Katihar</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 text-primary" />
                <div className="flex flex-col">
                  <a href="tel:+917488647962" className="hover:text-primary transition-colors">
                    +91 7488647962
                  </a>
                  <a href="tel:+916452243078" className="hover:text-primary transition-colors">
                    06452 243078
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0 text-primary" />
                <a href="mailto:sarfarazartktr@gmail.com" className="hover:text-primary transition-colors break-all">
                  sarfarazartktr@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/20 text-center">
          <p className="text-sm opacity-80">© {currentYear} Sarfaraz Art. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
