import { Coffee, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-coffee-950 border-t border-coffee-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="text-amber-600" size={28} />
              <div className="text-2xl font-serif font-bold text-amber-50">
                Marlbrew
              </div>
            </div>
            <p className="text-coffee-400 text-sm leading-relaxed">
              Premium coffee, artisan pastries, and exquisite cuisine in an
              elegant setting.
            </p>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-amber-50 font-semibold mb-4">Location</h4>
            <p className="text-coffee-400 text-sm leading-relaxed">
              Marlbrew St.
              <br />
              Downtown District
              <br />
              Available for reservations
            </p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-amber-50 font-semibold mb-4">Hours</h4>
            <div className="text-coffee-400 text-sm space-y-2">
              <p>Mon - Fri: 7am - 10pm</p>
              <p>Sat: 8am - 11pm</p>
              <p>Sun: 8am - 9pm</p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-amber-50 font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-coffee-400 hover:text-amber-600 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-coffee-400 hover:text-amber-600 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-coffee-400 hover:text-amber-600 transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="separator-line mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-coffee-500 text-sm">
          <p>&copy; {currentYear} Marlbrew St. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-amber-600 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-amber-600 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
