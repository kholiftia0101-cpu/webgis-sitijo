"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./DataSidebar.module.css";

const menus = [
  {
    label: "Layer Peta",
    href: "/peta",
    icon: "map",
  },
  {
    label: "Update Data",
    href: "/update",
    icon: "edit",
  },
  {
    label: "Tambah Data",
    href: "/tambah_data",
    icon: "plus",
  },
  {
    label: "Download Data",
    href: "/download",
    icon: "download",
  },
] as const;

function MenuIcon({ name }: { name: string }) {
  const common = {
    width: 21,
    height: 21,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "map":
      return (
        <svg {...common}>
          <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" />
          <path d="M9 3v15M15 6v15" />
        </svg>
      );

    case "edit":
      return (
        <svg {...common}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
        </svg>
      );

    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );

    case "download":
      return (
        <svg {...common}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <path d="m7 10 5 5 5-5M12 15V3" />
        </svg>
      );

    default:
      return null;
  }
}

export default function DataSidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.toolbar} aria-label="Navigasi data">
      {menus.map((menu) => {
        const active = pathname === menu.href;

        return (
          <Link
            key={menu.href}
            href={menu.href}
            className={`${styles.item} ${active ? styles.active : ""}`}
            title={menu.label}
            aria-label={menu.label}
            aria-current={active ? "page" : undefined}
          >
            <MenuIcon name={menu.icon} />
            <span className={styles.tooltip}>{menu.label}</span>
          </Link>
        );
      })}
    </aside>
  );
}
