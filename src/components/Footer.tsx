import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="font-serif text-xl mb-4">Om Nordic East Design</h3>
            <p className="font-light text-sm leading-relaxed opacity-90">
              Vi erbjuder noggrant utvalda designmöbler och heminredning som 
              förenar skandinavisk estetik med östlig harmoni.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl mb-4">Snabblänkar</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="font-light text-sm opacity-90 hover:opacity-100 transition-opacity">
                  Om oss
                </a>
              </li>
              <li>
                <a href="#" className="font-light text-sm opacity-90 hover:opacity-100 transition-opacity">
                  Våra varumärken
                </a>
              </li>
              <li>
                <a href="#" className="font-light text-sm opacity-90 hover:opacity-100 transition-opacity">
                  Hållbarhet
                </a>
              </li>
              <li>
                <a href="#" className="font-light text-sm opacity-90 hover:opacity-100 transition-opacity">
                  Karriär
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-serif text-xl mb-4">Kundservice</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="font-light text-sm opacity-90 hover:opacity-100 transition-opacity">
                  Kontakta oss
                </a>
              </li>
              <li>
                <a href="#" className="font-light text-sm opacity-90 hover:opacity-100 transition-opacity">
                  Leverans & Retur
                </a>
              </li>
              <li>
                <a href="#" className="font-light text-sm opacity-90 hover:opacity-100 transition-opacity">
                  Betalning
                </a>
              </li>
              <li>
                <a href="#" className="font-light text-sm opacity-90 hover:opacity-100 transition-opacity">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl mb-4">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 opacity-90" />
                <span className="font-light text-sm opacity-90">
                  Storgatan 1<br />111 22 Stockholm
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 opacity-90" />
                <span className="font-light text-sm opacity-90">08-123 456 78</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 opacity-90" />
                <span className="font-light text-sm opacity-90">info@nordiceastdesign.se</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-light text-xs opacity-80">
              © 2024 Nordic East Design. Alla rättigheter förbehållna.
            </p>
            
            <div className="flex items-center gap-4">
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;