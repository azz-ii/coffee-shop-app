import type { MenuCategory as IMenuCategory } from "@/data/menu";
import { MenuItem } from "./MenuItem";

interface MenuCategoryProps {
  category: IMenuCategory;
}

export function MenuCategory({ category }: MenuCategoryProps) {
  return (
    <div>
      <div className="mb-8">
        <h3 className="text-3xl font-serif font-bold text-amber-50 mb-3">
          {category.name}
        </h3>
        <div className="h-1 w-20 bg-gradient-to-r from-amber-600 to-transparent rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.items.map((item) => (
          <MenuItem key={item.name} item={item} />
        ))}
      </div>
    </div>
  );
}
