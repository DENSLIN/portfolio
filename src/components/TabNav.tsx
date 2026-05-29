"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Define our tab destinations
const TABS = [
  { label: "Profile", href: "/profile" },
  { label: "Project", href: "/project" },
  { label: "Contact", href: "/contact" },
];

export default function TabNav() {
  const pathname = usePathname();

  return (
    <div className="flex justify-between border-b border-gray-200 w-full mb-6">
      {TABS.map((tab) => {
        // Check if the current URL matches the link's destination
        const isActive = pathname === tab.href;

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex justify-center py-3 px-6 text-md font-large border-b-2 -mb-px w-full transition-all duration-200 ${isActive
              ? "border-purple-600 text-purple-600 font-semibold"
              : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}