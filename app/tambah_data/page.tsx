import type { Metadata } from "next";
import TambahDataClient from "@/components/tambah-data/TambahDataClient";
import DataSidebar from "@/components/layout/DataSidebar";
import Header from "@/components/layout/header";
import "./tambah-data.css";

export const metadata: Metadata = {
  title: "Tambah Data Infrastruktur | SITIJO",
  description: "Tambah data infrastruktur ke WebGIS SITIJO.",
};

export default function TambahDataPage() {
  return (
    <>
      <Header />
      <DataSidebar />
      <TambahDataClient />
    </>
  );
}
