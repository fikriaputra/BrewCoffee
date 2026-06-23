import { Search } from "lucide-react";

export default function MenuSearch() {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative w-full max-w-sm">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search menu..."
          className="
            w-full
            rounded-xl
            border
            border-gray-200
            bg-white
            py-3
            pl-11
            pr-4
            shadow-sm
            outline-none
          "
        />
      </div>

      <div className="flex items-center gap-3 self-end">
        <span className="text-sm text-gray-500">
          Sort by :
        </span>

        <select
          className="
            rounded-xl
            border
            border-gray-200
            bg-white
            px-4
            py-3
            shadow-sm
          "
        >
          <option>Popular</option>
          <option>Newest</option>
          <option>Price</option>
        </select>
      </div>
    </div>
  );
}