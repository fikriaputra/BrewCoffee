export default function MenuPagination() {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-2">
      <button className="h-8 w-8 rounded-lg bg-white text-sm shadow">
        ←
      </button>

      <button className="h-8 w-8 rounded-lg bg-[#B8793B] text-sm text-white shadow">
        1
      </button>

      <button className="h-8 w-8 rounded-lg bg-white text-sm shadow">
        2
      </button>

      <button className="h-8 w-8 rounded-lg bg-white text-sm shadow">
        3
      </button>

      <button className="h-8 w-8 rounded-lg bg-white text-sm shadow">
        →
      </button>
    </div>
  );
}