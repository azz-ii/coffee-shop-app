import { UtensilsCrossed, Wine, Zap, ParkingCircle } from "lucide-react";

const offerings = [
  {
    icon: UtensilsCrossed,
    title: "Buffet & À la Carte",
    description:
      "Choose from our full buffet service or curated à la carte offerings",
  },
  {
    icon: Wine,
    title: "Premium Beverages",
    description:
      "Specialty coffee, craft cocktails, and curated wine selection",
  },
  {
    icon: Zap,
    title: "Pet-Friendly",
    description: "Bring your furry friends to our welcoming outdoor terrace",
  },
  {
    icon: ParkingCircle,
    title: "Ample Parking",
    description: "Convenient parking available for all our guests",
  },
];

export function Events() {
  return (
    <section id="events" className="py-20 bg-coffee-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            Book Us For Your Next Event
          </h2>
          <div className="separator-line max-w-48 mx-auto" />
          <p className="text-coffee-300 text-lg mt-6">
            From intimate gatherings to grand celebrations, we create
            unforgettable experiences
          </p>
        </div>

        {/* Offerings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {offerings.map((offering, index) => {
            const Icon = offering.icon;
            return (
              <div
                key={index}
                className="bg-coffee-800 border border-coffee-700 rounded-lg p-8 hover:border-amber-600 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-600/10 rounded-lg group-hover:bg-amber-600/20 transition-colors">
                    <Icon className="text-amber-600" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-amber-50 mb-2">
                      {offering.title}
                    </h3>
                    <p className="text-coffee-400 leading-relaxed">
                      {offering.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-coffee-800 to-coffee-900 border border-amber-600/30 rounded-lg p-12">
          <h3 className="text-3xl font-serif font-bold text-amber-50 mb-4">
            Let's Create Something Special
          </h3>
          <p className="text-coffee-300 mb-8 max-w-2xl mx-auto">
            Contact us to discuss your event requirements and let our team craft
            the perfect experience
          </p>
          <button className="btn-primary">Get in Touch</button>
        </div>
      </div>
    </section>
  );
}
