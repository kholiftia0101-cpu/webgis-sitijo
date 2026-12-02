
import Header from "@/components/layout/header";
import PanduanAksesClient from "@/components/panduan/PanduanAksesClient";
import "./panduan.css";

const PDF_URL =
  "https://sitijo-assets.ruli-andaru.workers.dev/assets/panduan-webgis-sitijo.pdf";

export default function PanduanPage() {
  return (
    <>
      <Header />

      <main className="guide-page">
        <div className="guide-content-heading">
          <PanduanAksesClient />
        </div>

        <iframe
          src={PDF_URL}
          title="Panduan Penggunaan WEBGIS SITIJO"
          className="guide-pdf"
          width="100%"
          height="800"
        />
      </main>
    </>
  );
}
