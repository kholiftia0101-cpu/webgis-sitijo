"use client";

import { useEffect } from "react";
import { catatAkses } from "@/lib/log-akses-client";

const PDF_URL =
  "https://sitijo-assets.ruli-andaru.workers.dev/assets/panduan-webgis-sitijo.pdf";

export default function PanduanAksesClient() {
  useEffect(() => {
    void catatAkses({
      menu: "Panduan",
      aksi: "Buka Halaman",
      keterangan: "Membuka halaman Panduan Penggunaan SITIJO",
    });
  }, []);

  return (
    <a
      href={PDF_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="guide-download"
      onClick={() => {
        void catatAkses({
          menu: "Panduan",
          aksi: "Download PDF",
          keterangan: "Mengunduh buku Panduan Penggunaan WEBGIS SITIJO",
        });
      }}
    >
      Download Panduan PDF
      <span>↓</span>
    </a>
  );
}
