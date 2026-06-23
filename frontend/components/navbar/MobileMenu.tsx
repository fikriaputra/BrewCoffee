"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, ShoppingCart } from "lucide-react";
import { navLinks } from "@/data/navLinks";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  isOpen,
  onClose,
}: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`
          fixed inset-0 z-[1000] bg-black/70 backdrop-blur-sm transition-all duration-300
          ${
            isOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      />

      {/* Drawer */}
      <div
        className={`
          fixed top-0 right-0 z-[1001] h-screen w-[300px]
          border-l border-white/10
          bg-[#090909]/95
          backdrop-blur-2xl
          transition-transform duration-300 ease-in-out
          ${
            isOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <div>
            <h1 className="text-3xl font-bold text-white">
              BREW.
            </h1>

            <p className="text-[10px] tracking-[4px] text-gray-400">
              COFFEE SHOP
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-white"
          >
            <X size={28} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-8 flex flex-col px-6">
          {navLinks.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`
                  border-b border-white/5 py-5 text-lg font-medium transition
                  ${
                    active
                      ? "text-[#B8793B]"
                      : "text-white hover:text-[#B8793B]"
                  }
                `}
              >
                {link.title}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="absolute bottom-8 left-6 right-6">
            <button className="w-full rounded-xl bg-[#B8793B] py-4 font-medium text-white transition hover:bg-[#9A6738]">
            Order Now
            </button>
        </div>
      </div>
    </>
  );
}