"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface NavLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

const NavLink = ({ href, children, onClick, className }: NavLinkProps) => {
  const pathname = usePathname();

  const isActive = href === pathname;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        ${className}
        ${isActive ? "text-white font-semibold" : "text-gray-300 hover:text-white"}
      `}
    >
      {children}
    </Link>
  );
};

export default NavLink;