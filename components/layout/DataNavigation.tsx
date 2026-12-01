
"use client";

import { usePathname, useRouter } from "next/navigation";

const menus = [
  {
    id: "update",
    title: "Update Data",
    path: "/update",
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="7" ry="2.8" />
        <path d="M5 5v10c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V5" />
        <path d="M5 10c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8" />
      </>
    ),
  },
  {
    id: "delete",
    title: "Hapus Data",
    path: "/delete",
    icon: (
      <>
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="m19 6-1 14H6L5 6" />
        <path d="M10 11v5M14 11v5" />
      </>
    ),
  },
  {
    id: "tambah",
    title: "Tambah Data",
    path: "/tambah_data",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
  },
  {
    id: "download",
    title: "Download Data",
    path: "/download",
    icon: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5" />
        <path d="M4 17v3h16v-3" />
      </>
    ),
  },
];

export default function DataNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  // Sembunyikan navigasi hanya pada halaman Beranda.
  if (pathname === "/" || pathname === "/beranda") {
    return null;
  }

  return (
    <>
      <style jsx global>{`
        .sitijo-global-navigation {
          position: fixed;
          z-index: 1200;
          left: 8px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 5px;
          background: rgba(255, 255, 255, 0.96);
          border: 1px solid #dce8f8;
          border-radius: 12px;
          box-shadow: 0 5px 16px rgba(20, 70, 130, 0.13);
          backdrop-filter: blur(10px);
        }

        .sitijo-global-navigation button {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border: 1px solid transparent;
          border-radius: 9px;
          background: transparent;
          color: #1685f5;
          cursor: pointer;
          transition: 0.18s;
        }

        .sitijo-global-navigation button:hover,
        .sitijo-global-navigation button.active {
          background: #eaf3ff;
          border-color: #b8d7ff;
          color: #1267c5;
        }

        .sitijo-global-navigation svg {
          width: 18px;
          height: 18px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        @media (max-width: 600px) {
          .sitijo-global-navigation {
            left: 5px;
            padding: 4px;
          }

          .sitijo-global-navigation button {
            width: 31px;
            height: 31px;
          }
        }
      `}</style>

      <nav className="sitijo-global-navigation">
        {menus.map((menu) => (
          <button
            key={menu.id}
            type="button"
            title={menu.title}
            aria-label={menu.title}
            className={
              pathname === menu.path ||
              pathname.startsWith(menu.path + "/")
                ? "active"
                : ""
            }
            onClick={() => router.push(menu.path)}
          >
            <svg viewBox="0 0 24 24">
              {menu.icon}
            </svg>
          </button>
        ))}
      </nav>
    </>
  );
}
