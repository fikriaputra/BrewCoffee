import clsx from "clsx";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline";
}

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "rounded-xl px-8 py-4 font-medium transition duration-300",
        {
          "bg-[#B8793B] text-white hover:bg-[#9a6738]":
            variant === "primary",

          "border border-white/20 bg-black/20 text-white backdrop-blur-lg hover:border-[#B8793B]":
            variant === "outline",
        }
      )}
    >
      {children}
    </button>
  );
}