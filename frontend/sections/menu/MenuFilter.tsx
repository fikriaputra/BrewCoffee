const categories = [
  "All Menu",
  "Coffee",
  "Non Coffee",
  "Dessert",
  "Snack",
];

export default function MenuFilter() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {categories.map((item, index) => (
        <button
          key={item}
          className={`
            rounded-full px-6 py-3 text-sm font-medium transition
            ${
              index === 0
                ? "bg-[#B8793B] text-white"
                : "bg-white text-gray-600 shadow-sm hover:bg-[#B8793B] hover:text-white"
            }
          `}
        >
          {item}
        </button>
      ))}
    </div>
  );
}