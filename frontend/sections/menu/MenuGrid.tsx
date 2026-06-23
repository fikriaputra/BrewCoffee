import { menuData } from "@/data/menuData";
import MenuCard from "./MenuCard";

export default function MenuGrid() {
  return (
    <div
      className="
        grid
        grid-cols-2
        gap-5

        md:grid-cols-3

        lg:grid-cols-4
        lg:gap-6
      "
    >
      {menuData.map((item) => (
        <MenuCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  );
}