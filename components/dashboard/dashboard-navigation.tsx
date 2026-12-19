"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Layers3,
  Inbox,
  ChartNoAxesColumnIncreasing,
  Settings,
} from "lucide-react";

const navigation = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard, enabled: true },
  { label: "My forms", href: "/dashboard/forms", icon: FileText, enabled: true },
  { label: "Templates", href: "/dashboard/templates", icon: Layers3, enabled: false },
  { label: "Responses", href: "/dashboard/responses", icon: Inbox, enabled: false },
  { label: "Analytics", href: "/dashboard/analytics", icon: ChartNoAxesColumnIncreasing, enabled: false },
  { label: "Settings", href: "/dashboard/settings", icon: Settings, enabled: false },
] as const;

export function DashboardNavigation({
  mobile = false,
}: {
  mobile?: boolean;
}) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={mobile ? "Mobile dashboard" : "Dashboard"}
      className={
        mobile
          ? "flex gap-2 overflow-x-auto px-4 py-3 lg:hidden"
          : "hidden flex-col gap-1.5 px-4 lg:flex"
      }
    >
      {navigation.map(({ label, href, icon: Icon, enabled }) => {
        const active =
          href === "/dashboard"
            ? pathname === href
            : pathname === href || pathname.startsWith(href + "/");

        const base =
          "flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium";

        if (!enabled) {
          return (
            <span
              key={href}
              aria-disabled="true"
              title="Coming soon"
              className={base + " cursor-not-allowed " + (mobile ? "text-wine/45" : "text-white/45")}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
              {!mobile && <span className="ml-auto text-[10px]">Soon</span>}
              {mobile && <span className="sr-only">Coming soon</span>}
            </span>
          );
        }

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={
              base + " transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 " +
              (mobile
                ? active
                  ? "bg-burgundy text-white focus-visible:outline-burgundy"
                  : "text-wine hover:bg-blush/70 focus-visible:outline-burgundy"
                : active
                  ? "bg-white/20 text-white shadow-sm ring-1 ring-white/20 focus-visible:outline-white"
                  : "text-white/85 hover:bg-white/10 focus-visible:outline-white")
            }
          >
            <Icon size={18} aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
