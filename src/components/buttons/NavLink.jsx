"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavLink = ({ href, children }) => {
  const path = usePathname();
  const isActve = href === "/" ? path === "/" : path.startsWith(href);
  return (
    <div>
      <Link href={href} className={`${isActve && "text-primary"} font-medium`}>
        {children}
      </Link>
    </div>
  );
};

export default NavLink;
