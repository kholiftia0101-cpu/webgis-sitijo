
import Header from "@/components/layout/header";

const PDF_URL =
  "https://pub-713a8976c18a46cbb1c4eccac3de6a2a.r2.dev/assets/panduan-webgis-sitijo.pdf";

export default function PanduanPage() {
  return (
    <>
      <Header />

      <main className="guide-page">
        <div className="guide-shell">

          {/* HERO - MENGIKUTI JENIS DATA */}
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

          {/* KONTEN PANDUAN */}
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

            {/* PDF PREVIEW */}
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

      <style jsx>{`
        .guide-page {
          min-height: 100vh;
          padding: 38px 48px 60px;
          background: #f4f7fb;
          color: #172b45;
          font-family: Inter, "Segoe UI", Arial, sans-serif;
        }

        .guide-shell {
          max-width: 1500px;
          margin: 0 auto;
        }

        /* HERO */
        .guide-hero {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 234px;
          padding: 38px 54px;
          overflow: hidden;
          border-radius: 18px;
          background: linear-gradient(
            115deg,
            #071b34 0%,
            #0d345c 58%,
            #12617a 100%
          );
          box-shadow: 0 14px 34px rgba(13, 43, 74, 0.15);
        }

        .guide-hero::after {
          content: "";
          position: absolute;
          width: 430px;
          height: 430px;
          right: 9%;
          top: -310px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 50%;
          box-shadow:
            0 0 0 34px rgba(255, 255, 255, 0.025),
            0 0 0 72px rgba(255, 255, 255, 0.025);
        }

        .guide-hero-copy {
          position: relative;
          z-index: 1;
          max-width: 760px;
        }

        .guide-eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #9ed9e5;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.65px;
        }

        .guide-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #36c4b1;
          box-shadow: 0 0 0 4px rgba(54, 196, 177, 0.13);
        }

        .guide-hero h1 {
          margin: 20px 0 10px;
          color: #fff;
          font-size: clamp(28px, 3vw, 36px);
          font-weight: 750;
          letter-spacing: -0.8px;
        }

        .guide-hero p {
          max-width: 680px;
          margin: 0;
          color: #c2d1e1;
          font-size: 14px;
          line-height: 1.9;
        }

        /* ORNAMEN SI */
        .guide-hero-mark {
          position: relative;
          z-index: 1;
          width: 145px;
          height: 125px;
          margin-right: 5%;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .guide-ring {
          position: absolute;
          border: 1px solid rgba(148, 220, 226, 0.3);
          border-radius: 50%;
          transform: rotate(-28deg);
        }

        .guide-ring-one {
          width: 116px;
          height: 116px;
        }

        .guide-ring-two {
          width: 86px;
          height: 86px;
          border-color: rgba(148, 220, 226, 0.45);
        }

        .guide-mark-core {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          border-radius: 16px;
          background: linear-gradient(145deg, #25b8ae, #187d9b);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
          transform: rotate(-8deg);
        }

        .guide-mark-core span {
          color: #fff;
          font-size: 18px;
          font-weight: 800;
          transform: rotate(8deg);
          letter-spacing: 1px;
        }

        .guide-mark-dot {
          position: absolute;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #7ee0d0;
          box-shadow: 0 0 0 5px rgba(126, 224, 208, 0.12);
        }

        .guide-mark-dot-one {
          top: 13px;
          right: 28px;
        }

        .guide-mark-dot-two {
          bottom: 13px;
          left: 18px;
          background: #80b9f5;
        }

        /* KONTEN */
        .guide-content {
          margin-top: 36px;
        }

        .guide-content-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 17px;
        }

        .guide-kicker {
          display: block;
          margin-bottom: 5px;
          color: #168b91;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.35px;
        }

        .guide-content-heading h2 {
          margin: 0 0 5px;
          color: #142c49;
          font-size: 21px;
          font-weight: 750;
        }

        .guide-content-heading p {
          margin: 0;
          color: #718096;
          font-size: 12px;
          line-height: 1.7;
        }

        .guide-download {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
          padding: 11px 17px;
          border-radius: 9px;
          background: #17365d;
          color: #fff;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s, transform 0.2s;
        }

        .guide-download:hover {
          background: #12617a;
          transform: translateY(-2px);
        }

        .guide-download span {
          font-size: 17px;
        }

        /* PDF */
        .guide-pdf {
          height: calc(100vh - 390px);
          min-height: 600px;
          overflow: hidden;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 5px 18px rgba(17, 43, 70, 0.05);
        }

        .guide-pdf iframe {
          display: block;
          border: 0;
        }

        /* RESPONSIVE */
        @media (max-width: 1050px) {
          .guide-page {
            padding: 28px;
          }

          .guide-hero {
            padding: 34px;
          }
        }

        @media (max-width: 760px) {
          .guide-page {
            padding: 18px 14px 40px;
          }

          .guide-hero {
            min-height: 190px;
            padding: 27px 23px;
          }

          .guide-hero-mark {
            width: 90px;
            margin-right: 0;
            transform: scale(0.78);
          }

          .guide-hero h1 {
            font-size: 25px;
          }

          .guide-hero p {
            font-size: 12px;
          }

          .guide-eyebrow {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .guide-content {
            margin-top: 27px;
          }

          .guide-content-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .guide-pdf {
            height: 75vh;
            min-height: 500px;
          }
        }

        @media (max-width: 440px) {
          .guide-hero-mark {
            display: none;
          }

          .guide-hero {
            min-height: 165px;
          }

          .guide-hero h1 {
            font-size: 23px;
          }

          .guide-content-heading h2 {
            font-size: 18px;
          }

          .guide-download {
            width: 100%;
            justify-content: center;
          }

          .guide-pdf {
            min-height: 480px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .guide-download {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}
