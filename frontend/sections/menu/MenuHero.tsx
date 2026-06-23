import Image from "next/image";
import { Link2 } from "lucide-react";

export default function MenuHero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div
        className="
          relative
          min-h-[420px]
          lg:min-h-[480px]
        "
        style={{
          backgroundImage:
            "url('/images/menu/bg-coffee.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B170C]/90 via-black/50 to-transparent" />

        {/* Content */}
        <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-between px-6 pt-28 pb-14 lg:flex-row lg:pt-36">
          {/* Left */}
          <div className="max-w-md text-white">
            <div className="mb-4 flex items-center gap-3">
              <h1 className="font-serif text-5xl font-bold lg:text-7xl">
                Our Menu
              </h1>

              <Link2
                size={24}
                className="text-white"
              />
            </div>

            <p className="max-w-sm text-sm leading-7 text-gray-300 lg:text-lg">
              Berbagai pilihan menu terbaik
              untuk menemani harimu.
            </p>
          </div>

          {/* Right Image */}
          <div className="mt-10 lg:mt-0">
            <Image
              src="/images/menu/menu-drink.png"
              alt="Coffee"
              width={350}
              height={350}
              priority
              className="
                w-[220px]
                object-contain
                sm:w-[280px]
                lg:w-[360px]
              "
            />
          </div>
        </div>

        {/* Bottom Curve */}
        <div className="absolute bottom-0 left-0 right-0 h-8 rounded-t-[40px] bg-[#F7F4EF]" />
      </div>
    </section>
  );
}