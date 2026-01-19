import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center relative pt-16 overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-coffee-900 via-coffee-950 to-coffee-950" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-4 text-amber-600 text-sm font-semibold tracking-widest uppercase">
          Welcome to
        </div>

        <h1 className="text-6xl md:text-7xl font-serif font-bold mb-6 text-amber-50">
          Marlbrew St.
        </h1>

        <p className="text-2xl md:text-3xl text-coffee-300 font-light mb-12">
          Coffee & Resto
        </p>

        <p className="text-lg text-coffee-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          Experience the perfect blend of exceptional coffee, artisan pastries,
          and exquisite cuisine in our intimate and elegant café space.
        </p>

        <a href="#menu" className="btn-primary inline-block mb-12">
          View Our Menu
        </a>

        {/* Scroll Indicator */}
        <div className="flex justify-center animate-bounce">
          <ArrowDown className="text-amber-600" size={28} />
        </div>
      </div>
    </section>
  );
}
