import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { Coffee } from "lucide-react";
import Stats from "./Stats";

export default function HeroContent() {
  return (
    <div className="z-10 w-full lg:w-1/2">
      {/* Subtitle */}
      <p className="mb-4 text-lg italic text-[#B8793B] sm:text-xl lg:text-2xl">
        Best Coffee in Town
      </p>

      {/* Title */}
      <h1 className="font-serif text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
        Brewed
        <br />
        With Passion
      </h1>

      {/* Description */}
      <p className="mt-6 max-w-lg text-base leading-relaxed text-gray-300 sm:text-lg">
        Nikmati kopi premium dengan biji pilihan terbaik
        dan suasana hangat untuk harimu.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button>
          <div className="flex items-center gap-2">
            Order Now
            <Coffee size={18} />
          </div>
        </Button>

        <Button variant="outline">
          <div className="flex items-center gap-2">
            View Menu
            <ArrowRight size={18} />
          </div>
        </Button>
      </div>

      {/* Stats */}
      <Stats />
    </div>
  );
}