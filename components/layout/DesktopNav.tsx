"use client";

import Link from "next/link";

import { NavDropdown } from "@/components/layout/NavDropdown";
import { isNavDropdown, mainNavigation } from "@/lib/navigation";

export function DesktopNav() {
  return (
    <nav className="absolute left-1/2 hidden -translate-x-1/2 lg:block" aria-label="Main">
      <ul className="flex items-center gap-5 xl:gap-7">
        {mainNavigation.map((item) =>
          isNavDropdown(item) ? (
            <NavDropdown key={item.id} menu={item} />
          ) : (
            <li key={item.href}>
              <Link href={item.href} className="nav-link">
                {item.label}
              </Link>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}
