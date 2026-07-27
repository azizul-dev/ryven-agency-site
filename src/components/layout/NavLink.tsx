"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ href, children, onClick, className }) => {
  const pathname = usePathname();

  // 🔥 এখানে চেক করছি এই লিংকটাই এখন যে পেজে আছি সেটা কিনা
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