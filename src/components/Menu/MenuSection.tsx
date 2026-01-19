import { menuData } from "@/data/menu";
import { MenuCategory } from "./MenuCategory";

export function MenuSection() {
  return (
    <section id="menu" className="py-24 bg-coffee-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4 text-amber-50">
            Our Menu
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-amber-600 to-transparent rounded-full" />
            <span className="text-amber-600 font-semibold tracking-widest uppercase text-sm">
              Culinary Excellence
            </span>
            <div className="h-1 w-12 bg-gradient-to-l from-amber-600 to-transparent rounded-full" />
          </div>
          <p className="text-coffee-300 text-lg mt-6 max-w-2xl mx-auto">
            Carefully curated dishes crafted with premium ingredients and
            culinary expertise
          </p>
        </div>

        {/* Menu Categories */}
        <div className="space-y-20">
          {menuData.map((category) => (
            <MenuCategory key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
