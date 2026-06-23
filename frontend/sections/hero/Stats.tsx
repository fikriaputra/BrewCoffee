import { heroStats } from "@/data/heroData";

export default function Stats() {
  return (
    <div className="mt-12">
      <div
        className="
          flex
          flex-col
          overflow-hidden
          rounded-[24px]
          border
          border-[#B8793B]/15
          bg-[#1A120C]/35
          backdrop-blur-xl
          shadow-[0_8px_30px_rgba(0,0,0,0.25)]

          sm:inline-flex
          sm:flex-row
        "
      >
        {heroStats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className={`
                flex
                items-center
                gap-4
                px-6
                py-4
                sm:px-8 
                sm:py-5

                ${
                  index !== heroStats.length - 1
                    ? `
                      border-b border-white/10
                      sm:border-b-0
                      sm:border-r
                      sm:border-white/10
                    `
                    : ""
                }
              `}
            >
              {/* Icon */}
              <Icon
                className="
                  h-6 w-6
                  text-[#C78A4A]
                  sm:h-7 sm:w-7
                "
                strokeWidth={1.8}
              />

              {/* Text */}
              <div className="leading-none">
                <h4 className="text-[24px] font-bold text-white sm:text-[34px]">
                  {item.value}
                </h4>

                <p className="mt-1 text-[13px] text-gray-300 sm:mt-2 sm:text-[15px]">
                  {item.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}