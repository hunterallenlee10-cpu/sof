"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * The logo link. From another page it goes home (RouteScrollTop opens it at the top). On the home
 * page itself Next would do nothing, so it scrolls back to the top and drops any #section from the
 * address. Smooth or instant follows the html scroll-behavior, which respects reduced motion.
 */
export default function HomeLink({ className, children }: { className?: string; children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      className={className}
      onClick={(e) => {
        if (pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        if (window.location.hash) history.replaceState(history.state, "", "/" + window.location.search);
        window.scrollTo({ top: 0, left: 0 });
      }}
    >
      {children}
    </Link>
  );
}
