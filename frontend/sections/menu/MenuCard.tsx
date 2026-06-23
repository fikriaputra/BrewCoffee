import Image from "next/image";
import { Heart, Plus } from "lucide-react";

interface MenuCardProps {
  item: any;
}

export default function MenuCard({
  item,
}: MenuCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative h-32 sm:h-44 lg:h-52">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
        />

        <button className="absolute right-3 top-3 rounded-full bg-white p-2 shadow">
          <Heart size={14} />
        </button>
      </div>

      <div className="p-3 lg:p-5">
        <h3 className="text-sm font-semibold lg:text-lg">
          {item.name}
        </h3>

        <p className="mt-2 text-xs text-gray-500 lg:text-sm">
          {item.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-semibold lg:text-lg">
            {item.price}
          </span>

          <button className="rounded-md bg-[#B8793B] p-1.5 text-white lg:p-2">
            <Plus size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}