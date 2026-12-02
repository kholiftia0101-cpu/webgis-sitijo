
import Header from "@/components/layout/header";
import "./panduan.css";

const PDF_URL =
  "https://pub-713a8976c18a46cbb1c4eccac3de6a2a.r2.dev/assets/panduan-webgis-sitijo.pdf";

export default function PanduanPage() {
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
                <span>SI</span>
              </div>

              <i className="guide-mark-dot guide-mark-dot-one" />
              <i className="guide-mark-dot guide-mark-dot-two" />
            </div>
          </section>

          <section className="guide-content">
            <div className="guide-content-heading">
              <div>
                <span className="guide-kicker">DOKUMENTASI SISTEM</span>
                <h2>Buku Panduan WEBGIS SITIJO</h2>
                <p>
                  Preview dokumen panduan penggunaan Sistem Informasi
                  Infrastruktur Kota Yogyakarta.
                </p>
              </div>

              <a
                href={PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="guide-download"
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
