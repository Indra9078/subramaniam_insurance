"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/listings", label: "Listings" },
  { href: "/admin/products", label: "Plans" },
  { href: "/admin/requests", label: "Requests" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/faqs", label: "FAQs" },
  { href: "/admin/leads", label: "Leads" },
];

export function AdminNav() {
  const pathname = usePathname() ?? "";
  return (
    <div className="mx-auto max-w-[1180px] overflow-x-auto px-2 pb-2 md:px-4">
      <nav aria-label="Admin" className="seg seg-dark">
        {links.map((l) => {
          const active = l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
          return (
            <Link key={l.href} href={l.href} aria-current={active ? "page" : undefined} className="whitespace-nowrap text-sm">
              {l.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
