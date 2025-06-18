"use client";
import { useTracking } from "@/libs/analytics/tracking";
import { usePathname } from "next/navigation";
import { A } from "../a-div";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  navSection?: string; // e.g., "header", "footer", "sidebar"
};

export function NavLink({
  href,
  children,
  className,
  navSection,
}: NavLinkProps) {
  const { trackCustom } = useTracking();
  const pathname = usePathname();

  // Correctly accepts the event to match the 'A' component's onClick signature
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const location = navSection || getLocationFromPathname(pathname);

    trackCustom("navigation:link_click", {
      destination: href,
      navigation_type: getNavigationType(href),
      menu_section: location,
    });
  };

  return (
    <A href={href} className={className} onClick={handleClick}>
      {children}
    </A>
  );
}

// Helper functions
function getLocationFromPathname(pathname: string): string {
  if (pathname === "/") return "homepage";
  const segments = pathname.split("/").filter(Boolean);
  return segments[0] || "unknown";
}

function getNavigationType(href: string): string {
  if (href.startsWith("http")) return "external_link";
  if (href.startsWith("#")) return "anchor_link";
  if (href.startsWith("mailto:") || href.startsWith("tel:"))
    return "contact_link";
  return "internal_link";
}
