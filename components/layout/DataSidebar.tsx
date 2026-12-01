
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./DataSidebar.module.css";

type Props = {
  variant?: "map" | "page";
  onLayerClick?: () => void;
};

const menus = [
  {
    label: "Layer Peta",
    href: "/peta",
    icon: (
      <path d="m3 7 9-4 9 4-9 4-9-4ZM3 12l9 4 9-4M3 17l9 4 9-4" />
    ),
  },
  {
    label: "Update Data",
    href: "/update",
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="7" ry="2.8" />
        <path d="M5 5v10c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V5" />
        <path d="M5 10c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8" />
      </>
    ),
  },
  {
    label: "Tambah Data",
    href: "/tambah_data",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
  },
  {
    label: "Download Data",
    href: "/download",
    icon: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5" />
        <path d="M4 17v3h16v-3" />
      </>
    ),
  },
];

export default function DataSidebar({
  variant = "page",
  onLayerClick,
}: Props) {
  const pathname = usePathname();

  return (
    <nav
      className={`${styles.toolbar} ${
        variant === "map" ? styles.map : styles.page
      }`}
      aria-label="Navigasi fitur SITIJO"
    >
      {menus.map((menu, index) => {
        const active = pathname === menu.href;

        // Di halaman peta, tombol pertama membuka/menutup panel layer.
        if (index === 0 && active && onLayerClick) {
          return (
            <button
              key={menu.href}
              type="button"
              className={active ? styles.active : ""}
              title={menu.label}
              aria-label={menu.label}
              aria-current="page"
              onClick={onLayerClick}
            >
              <svg viewBox="0 0 24 24">
                {menu.icon}
              </svg>
            </button>
          );
        }

        return (
          <Link
            key={menu.href}
            href={menu.href}
            className={active ? styles.active : ""}
            title={menu.label}
            aria-label={menu.label}
            aria-current={active ? "page" : undefined}
          >
            <svg viewBox="0 0 24 24">
              {menu.icon}
            </svg>
          </Link>
        );
      })}
    </nav>
  );
}
