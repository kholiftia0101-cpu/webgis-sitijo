
import type { Metadata } from "next";
import Header from "@/components/layout/header";
import TambahDataClient from "@/components/tambah-data/TambahDataClient";
import "./tambah-data.css";

export const metadata: Metadata = {
  title: "Tambah Data Infrastruktur | SITIJO",
  description: "Tambah data infrastruktur ke WebGIS SITIJO.",
};

export default function TambahDataPage() {
  return (
    <main>
      <Header />
      <TambahDataClient />
    </main>
  );
}
