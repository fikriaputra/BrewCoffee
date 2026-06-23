import MenuHero from "./MenuHero";
import MenuFilter from "./MenuFilter";
import MenuSearch from "./MenuSearch";
import MenuGrid from "./MenuGrid";
import MenuPagination from "./MenuPagination";

export default function MenuSection() {
  return (
    <section className="bg-[#F7F4EF] pb-20">
      <MenuHero />

      <div className="relative z-20 -mt-8">
        <div className="mx-auto max-w-7xl px-5">
          <MenuFilter />

          <div className="mt-8">
            <MenuSearch />
          </div>

          <div className="mt-8">
            <MenuGrid />
          </div>

          <MenuPagination />
        </div>
      </div>
    </section>
  );
}