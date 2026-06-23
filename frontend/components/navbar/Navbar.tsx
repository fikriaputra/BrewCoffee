"use client";

import Image from "next/image";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import { ShoppingCart, Menu } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scroll, setScroll] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (openMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [openMenu]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[999]">
        <div
          className={`
            transition-all
            duration-500
            ease-in-out
            ${
              scroll
                ? `
                  w-full
                  border-b
                  border-white/10
                  bg-[#080808]/95
                  backdrop-blur-2xl
                  shadow-[0_10px_40px_rgba(0,0,0,0.5)]
                `
                : `
                  mx-auto
                  mt-4
                  max-w-7xl
                  rounded-2xl
                  bg-transparent
                `
            }
          `}
        >
          <div
            className={`
              mx-auto
              flex
              max-w-7xl
              items-center
              justify-between
              px-5
              lg:px-8
              transition-all
              duration-500
              ${
                scroll
                  ? "h-[80px]"
                  : "h-[90px]"
              }
            `}
          >
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Image
                src="/logo/logo.png"
                alt="Brew Coffee"
                width={55}
                height={55}
                priority
                className="transition-all duration-500"
              />

              <div>
                <h1 className="text-2xl font-bold text-white lg:text-3xl">
                  BREW.
                </h1>

                <p className="text-[9px] tracking-[3px] text-gray-300 lg:text-[10px] lg:tracking-[4px]">
                  COFFEE SHOP
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <NavLinks />

            {/* Right Side */}
            <div className="flex items-center gap-5 lg:gap-10">
              {/* Cart */}
              <button className="relative text-white transition hover:text-[#B8793B]">
                <ShoppingCart size={22} />

                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#B8793B] text-xs text-white">
                  2
                </span>
              </button>

              {/* Desktop Order Button */}
              <button
                className="
                  hidden
                  lg:block
                  rounded-xl
                  bg-[#B8793B]
                  px-6
                  py-3
                  font-medium
                  text-white
                  transition-all
                  duration-300
                  hover:bg-[#9A6738]
                  hover:shadow-lg
                  hover:shadow-[#B8793B]/20
                "
              >
                Order Now
              </button>

              {/* Mobile Menu */}
              <button
                onClick={() => setOpenMenu(true)}
                className="text-white lg:hidden"
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={openMenu}
        onClose={() => setOpenMenu(false)}
      />
    </>
  );
}