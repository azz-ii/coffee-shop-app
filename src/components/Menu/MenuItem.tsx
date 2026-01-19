import type { MenuItem as IMenuItem } from "@/data/menu";

interface MenuItemProps {
  item: IMenuItem;
}

export function MenuItem({ item }: MenuItemProps) {
  return (
    <div className="group bg-coffee-800/50 hover:bg-coffee-800 rounded-lg overflow-hidden transition-all duration-300 border border-coffee-700 hover:border-amber-600/50">
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden bg-coffee-700">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23483a26' width='400' height='400'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='%23b89968' text-anchor='middle' dominant-baseline='middle' font-family='Arial'%3ENo Image Available%3C/text%3E%3C/svg%3E";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-coffee-700 to-coffee-800">
            <span className="text-coffee-500 text-sm">No Image</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h4 className="text-lg font-semibold text-amber-50 line-clamp-2">
            {item.name}
          </h4>
          <div className="flex-shrink-0 text-amber-600 font-bold text-lg whitespace-nowrap">
            ₱{item.price.toFixed(2)}
          </div>
        </div>

        {item.description && (
          <p className="text-sm text-coffee-300 leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
}
