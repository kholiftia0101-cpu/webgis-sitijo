import Link from "next/link";
import { getSession } from "@/lib/auth/session";
import Header from "@/components/layout/header";
const asset = (name: string) =>
  `${process.env.NEXT_PUBLIC_ASSET_BASE || "https://sitijo-assets.ruli-andaru.workers.dev"}/assets/${name}`;
const features = [
  ["profil.png", "Informasi Profil DPUPKP Kota Yogyakarta", "/info"],
  ["data.png", "Ketersediaan Data Infrastruktur", "/jenisdata"],
  ["peta.png", "Peta Infrastruktur", "/peta"],
  ["update.png", "Update Data Infrastruktur", "/update"],
  ["tambah.png", "Tambah Data Infrastruktur", "/tambah_data"],
  ["download.png", "Download Data Infrastruktur", "/download"],
  ["riwayat.png", "Riwayat Akses Pengguna", "/riwayat"],
  ["panduan.png", "Panduan Penggunaan WEBGIS SITIJO", "/panduan"],
];
const departments = [
  ["penataan_bangunan.png", "Bidang Penataan Bangunan"],
  ["konstruksi.png", "Bidang Pengendalian & Pembinaan Jasa Konstruksi"],
  ["perumahan.png", "Bidang Perumahan & Kawasan Permukiman"],
  ["jalan_jembatan.png", "Bidang Jalan & Jembatan"],
  ["drainase.png", "Bidang Sumber Daya Air & Drainase"],
  ["pal.png", "UPT Pengelolaan Air Limbah"],
  ["rusunawa.png", "UPT Pengelolaan Rusunawa"],
  ["pju.png", "UPT Penerangan Jalan Umum"],
];
export default async function Home() {
  const user = await getSession();
  const isLoggedIn = Boolean(user);
  const isAdmin =
    String(user?.unit || "").toLowerCase() === "admin";
  const protectedHref = (href: string) =>
    isLoggedIn ? href : `/login?redirect=${encodeURIComponent(href)}`;
  const visibleFeatures = features.filter(([, , href]) => {
    if (href === "/riwayat" && !isAdmin) {
      return false;
    }
    return true;
  });
return (
  <main className="home">
  <Header />

  <section className="hero"
      style={{
        backgroundImage: `linear-gradient(90deg,rgba(0,26,58,.82),rgba(0,37,74,.35)),url(${asset("background.jpg")})`,
      }}
    >
    
        <div className="hero-copy">
          <span className="eyebrow">
            WEBGIS INFRASTRUKTUR KOTA YOGYAKARTA
          </span>
          <h1>
            Satu Data, Satu Peta
            <br />
            Infrastruktur Kota Yogyakarta
          </h1>
          <p>
            Sistem Informasi Infrastruktur Kota Yogyakarta
            (SITIJO) merupakan platform digital internal Dinas
            Pekerjaan Umum, Perumahan dan Kawasan Permukiman
            Kota Yogyakarta yang menyajikan data spasial dan
            data atribut penunjang infrastruktur Kota Yogyakarta.
          </p>
          <Link
            className="gold-button"
            href={protectedHref("/peta")}
          >
            Explore Peta <span>→</span>
          </Link>
        </div>
      </section>
      <section className="intro-grid">
        <article>
          <span className="section-kicker">
            KOLABORASI DAN INTEGRASI DATA
          </span>
          <h2>Kolaborasi dan Integrasi Data</h2>
          <p>
            Website based Geographic Information System
            (WEBGIS) SITIJO dapat digunakan sebagai sarana
            koordinasi antar Bidang dan UPT di lingkup DPUPKP
            Kota Yogyakarta untuk pengelolaan data infrastruktur.
          </p>
        </article>
        <article className="access-card">
          <div className="lock">♙</div>
          <h2>
            {isLoggedIn
              ? "Akses Berhasil Diaktifkan"
              : "Akses Terbatas dan Terlindungi"}
          </h2>
          <p>
            {isLoggedIn
              ? `Selamat datang, ${user?.username}. Kamu sudah login dan dapat mengakses menu sesuai hak akses akun.`
              : "Platform digital ini hanya dapat diakses oleh Bidang, UPT, dan beberapa pihak terkait di lingkup DPUPKP Kota Yogyakarta."}
          </p>
          {isLoggedIn ? (
            <Link href="/peta">
              Buka Peta Infrastruktur →
            </Link>
          ) : (
            <Link href="/login">
              Sign In →
            </Link>
          )}
        </article>
      </section>
      <section className="section">
        <div className="section-heading">
          <span className="section-kicker">
            FITUR YANG TERSEDIA PADA WEBGIS SITIJO
          </span>
          <h2>Fitur WEBGIS SITIJO</h2>
          <p>
            Seluruh kebutuhan informasi dan pengelolaan data
            infrastruktur dalam satu platform.
          </p>
        </div>
        <div className="feature-grid">
          {visibleFeatures.map(([img, label, href]) => (
            <Link
              href={protectedHref(href)}
              className="feature-card"
              key={label}
            >
              <img src={asset(img)} alt="" />
              <strong>{label}</strong>
              <span>
                {isLoggedIn
                  ? "Jelajahi fitur →"
                  : "Login untuk mengakses →"}
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section department-section">
        <div className="department-heading">
          <div className="department-heading-copy">
            <h2>
              <span className="department-heading-label">BIDANG TERKAIT</span>
              <span className="department-heading-title">
                Data Infrastruktur pada <span>SITIJO</span>
              </span>
            </h2>
            <p>
              Telusuri bidang-bidang yang berkaitan dengan penyajian data geospasial pada
              Sistem Informasi Infrastruktur Kota Yogyakarta (SITIJO).
            </p>
          </div>
        </div>

        <div className="department-grid">
          {departments.slice(0, 4).map(([img, label]) => (
            <article className="department-card" key={label}>
              <div className="department-image-wrap">
                <img src={asset(img)} alt="" loading="lazy" />
              </div>
              <h3>{label}</h3>
            </article>
          ))}
        </div>

        {departments.length > 4 && (
          <details className="department-more">
            <summary className="department-toggle">
              <span className="department-toggle-collapsed">Lihat Semua</span>
              <span className="department-toggle-expanded">Tampilkan Lebih Sedikit</span>
              <span className="department-toggle-icon" aria-hidden="true">→</span>
            </summary>
            <div className="department-grid department-grid-extra">
              {departments.slice(4).map(([img, label]) => (
                <article className="department-card" key={label}>
                  <div className="department-image-wrap">
                    <img src={asset(img)} alt="" loading="lazy" />
                  </div>
                  <h3>{label}</h3>
                </article>
              ))}
            </div>
          </details>
        )}
      </section>
      
      <section
        className="section external"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.05fr)",
          gap: "48px",
          alignItems: "center",
          paddingTop: "65px",
          paddingBottom: "65px",
        }}
      >
        <div className="external-heading">
          <span className="section-kicker">
            WEBSITE DPUPKP KOTA YOGYAKARTA
          </span>
      
          <h2>
            Ketersediaan Website di DPUPKP Kota Yogyakarta
          </h2>
      
          <p style={{
            color: "#718096",
            fontSize: "15px",
            lineHeight: 1.8,
            marginTop: "14px",
          }}>
            Akses berbagai layanan informasi dan sistem pendukung
            infrastruktur yang dikelola oleh DPUPKP Kota Yogyakarta.
          </p>
        </div>
      
        <div
          className="external-links"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {[
            {
              code: "L",
              name: "LINTAS",
              description: "Layanan Informasi Jembatan Kota Yogyakarta",
              url: "https://lintas.geo-ai.id",
              color: "#EAF2F9",
            },
            {
              code: "D",
              name: "WEBSITE DPUPKP",
              description: "Dinas Pekerjaan Umum Perumahan dan Kawasan Permukiman",
              url: "https://pu.jogjakota.go.id",
              color: "#FFF5D5",
            },
            {
              code: "P",
              name: "YOGYAPSU",
              description: "Sistem Informasi PSU Perumahan",
              url: "https://yogyapsu.vercel.app",
              color: "#EAF4EF",
            },
      
            // SIBANGJO hanya tampil jika pengguna sudah login
            ...(isLoggedIn
              ? [
                  {
                    code: "S",
                    name: "SIBANGJO",
                    description: "Sistem Informasi Bangunan dan Infrastruktur",
                    url: "https://sibangjo.vercel.app/",
                    color: "#EAF2F9",
                  },
                ]
              : []),
          ].map((site) => (
            <a
              key={site.name}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="external-link-card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "17px 19px",
                minHeight: "82px",
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "15px",
                textDecoration: "none",
                transition: "all .2s ease",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  minWidth: "46px",
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "12px",
                  background: site.color,
                  color: "#123354",
                  fontSize: "20px",
                  fontWeight: 800,
                }}
              >
                {site.code}
              </span>
      
              <span style={{ flex: 1, minWidth: 0 }}>
                <strong
                  style={{
                    display: "block",
                    color: "#173B5D",
                    fontSize: "14px",
                    fontWeight: 700,
                    marginBottom: "5px",
                  }}
                >
                  {site.name}
                </strong>
      
                <span
                  style={{
                    display: "block",
                    color: "#718096",
                    fontSize: "12px",
                    lineHeight: 1.5,
                  }}
                >
                  {site.description}
                </span>
              </span>
      
              <span
                style={{
                  color: "#B58A00",
                  fontSize: "21px",
                  fontWeight: 600,
                }}
              >
                ↗
              </span>
            </a>
          ))}
        </div>
      </section>
      <section className="facts">
        <div className="section-heading">
          <span className="section-kicker">
            KILAS BATASAN DATA
          </span>
          <h2>Kilas Batasan Data Kota Yogyakarta</h2>
          <p>
            Kota Yogyakarta secara astronomis terletak di
            antara 7°15&apos;24&quot; sampai dengan 7°49&apos;26&quot; Lintang
            Selatan dan 110°24&apos;19&quot; sampai dengan 110°28&apos;53&quot;
            Bujur Timur, dengan ketinggian rata-rata 114 m
            di atas permukaan laut.
          </p>
        </div>
        <div className="stat-grid">
          {[
            ["luas.png", "32.82", "Luas Wilayah (km²)"],
            ["kecamatan.png", "14", "Kemantren"],
            ["kelurahan.png", "45", "Kelurahan"],
            ["rw.png", "616", "RW"],
            ["rt.png", "2535", "RT"],
          ].map(([img, n, label]) => (
            <div className="stat" key={label}>
              <img src={asset(img)} alt="" />
              <b>{n}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>
      

<footer className="footer">
  
  {/* KOLOM KIRI: SELURUH INFORMASI */}
  <div className="footer-info-column">
    <div className="footer-top">
      <div className="footer-heading">
        <span className="footer-kicker">
          SITIJO · OFFICIAL INFORMATION PORTAL
        </span>
        <h2>
          Hubungi <span>DPUPKP Kota Yogyakarta</span>
        </h2>
      </div>
    </div>

    <div className="footer-contact">
      <div className="footer-contact-item">
        <span className="footer-icon">⌂</span>
        <div>
          <h3>Alamat Kantor</h3>
          <p>
            Jl. Kenari No. 56, Kelurahan Muja Muju,
            Kemantren Umbulharjo, Kota Yogyakarta,
            Daerah Istimewa Yogyakarta 55165
          </p>
        </div>
      </div>

      <div className="footer-contact-item">
        <span className="footer-icon">☎</span>
        <div>
          <h3>Telepon</h3>
          <p>
            <a href="tel:+62274515867">(0274) 515867</a><br />
            <a href="tel:+62274586795">(0274) 586795</a><br />
            <a href="tel:+62274515866">(0274) 515866</a>
          </p>
        </div>
      </div>

      <div className="footer-contact-item">
        <span className="footer-icon">▣</span>
        <div>
          <h3>Fax</h3>
          <p>(0274) 586795</p>
        </div>
      </div>

      <div className="footer-contact-item">
        <span className="footer-icon">✉</span>
        <div>
          <h3>Email Resmi</h3>
          <p>
            <a href="mailto:puperkim@jogjakota.go.id">
              puperkim@jogjakota.go.id
            </a>
          </p>
        </div>
      </div>

      <div className="footer-contact-item">
        <span className="footer-icon">◉</span>
        <div>
          <h3>Hotline Pengaduan</h3>
          <p>
            SMS: <a href="sms:08122780001">08122780001</a><br />
            Email: <a href="mailto:upik@jogjakota.go.id">
              upik@jogjakota.go.id
            </a>
          </p>
        </div>
      </div>
    </div>
    
  <section className="section external">
        <div>
          <span className="section-kicker">
            WEBSITE DPUPKP KOTA YOGYAKARTA
          </span>
          <h2>
            Ketersediaan Website di DPUPKP Kota Yogyakarta
          </h2>
        </div>
        <div className="external-links">
          <a
            href="https://lintas.geo-ai.id"
            target="_blank"
            rel="noopener noreferrer"
          >
            LINTAS — Layanan Informasi Jembatan Kota Yogyakarta ↗
          </a>
          <a
            href="https://pu.jogjakota.go.id"
            target="_blank"
            rel="noopener noreferrer"
          >
            Website DPUPKP Kota Yogyakarta ↗
          </a>
          <a
            href="https://yogyapsu.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            YOGYAPSU — Sistem Informasi PSU Perumahan ↗
          </a>
        </div>
      </section>
    </div> {/* Penutup footer-info-column */}

  {/* KOLOM KANAN: GOOGLE MAPS */}
  <div className="footer-map-section">
    <div className="footer-map-heading">
      <div>
        <span>LOCATION</span>
      </div>
    </div>

    <div className="footer-map">
      <iframe
        title="Lokasi Kantor DPUPKP Kota Yogyakarta"
        src="https://www.google.com/maps?q=Jl.%20Kenari%20No.%2056%2C%20Muja%20Muju%2C%20Umbulharjo%2C%20Yogyakarta&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  </div>

  {/* COPYRIGHT FULL WIDTH */}
  <div className="footer-bottom">
    <div className="footer-copyright">
      <span className="footer-copyright-mark">S</span>
      <p>
        © {new Date().getFullYear()} Dinas Pekerjaan Umum,
        Perumahan dan Kawasan Permukiman Kota Yogyakarta.
        <br />
        <span>
          Sistem Informasi Infrastruktur Kota Yogyakarta · SITIJO
        </span>
      </p>
    </div>

    <a href="https://pu.jogjakota.go.id/"
      target="_blank" rel="noopener noreferrer"
      className="footer-official-link">
      Website Resmi DPUPKP ↗
    </a>
  </div>
</footer>
    </main>
  );
}
