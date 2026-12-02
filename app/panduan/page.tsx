"use client";

import { useEffect } from "react";
import Header from "@/components/layout/header";
import { catatAkses } from "@/lib/log-akses-client";
import "./panduan.css";

const PDF_URL =
  "https://sitijo-assets.ruli-andaru.workers.dev/assets/panduan-webgis-sitijo.pdf";

export default function PanduanPage() {
  useEffect(() => {
    void catatAkses({
      menu: "Panduan",
      aksi: "Buka Halaman",
      keterangan: "Membuka halaman Panduan Penggunaan SITIJO",
    });
  }, []);
  
  return (
    <>
      <Header />

      <main className="guide-page">
        <div className="guide-shell">
          <section className="guide-hero">
            <div className="guide-hero-copy">
              <div className="guide-eyebrow">
                <span className="guide-dot" />
                SISTEM INFORMASI INFRASTRUKTUR KOTA YOGYAKARTA
              </div>

              <h1>Panduan Penggunaan SITIJO</h1>

              <p>
                Pelajari tata cara penggunaan Sistem Informasi
                Infrastruktur Kota Yogyakarta melalui buku panduan
                WEBGIS SITIJO yang tersedia dalam satu tampilan terpadu.
              </p>
            </div>

            <div className="guide-hero-mark" aria-hidden="true">
              <div className="guide-ring guide-ring-one" />
              <div className="guide-ring guide-ring-two" />

              <div className="guide-mark-core">
                <span>PP</span>
              </div>

              <i className="guide-mark-dot guide-mark-dot-one" />
              <i className="guide-mark-dot guide-mark-dot-two" />
            </div>
          </section>

          <section className="guide-content">
            <div className="guide-content-heading">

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
            </div>

            <div className="guide-pdf">
              <iframe
                src={`${PDF_URL}#toolbar=1&navpanes=1&view=FitH`}
                title="Panduan Penggunaan WEBGIS SITIJO"
                width="100%"
                height="100%"
              />
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
