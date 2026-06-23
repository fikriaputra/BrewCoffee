"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/navLinks";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="hidden items-center gap-10 lg:flex">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`
                group
                relative
                text-sm
                font-medium
                transition-all
                duration-300
                ${
                  isActive
                    ? "text-white"
                    : "text-gray-300 hover:text-white"
                }
              `}
            >
              {link.title}

              {/* Underline Animation */}
              <span
                className={`
                  absolute
                  -bottom-3
                  left-0
                  h-[2px]
                  rounded-full
                  bg-[#B8793B]
                  transition-all
                  duration-300
                  ${
                    isActive
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }
                `}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}