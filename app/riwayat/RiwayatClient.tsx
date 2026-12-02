"use client";

import { useEffect, useMemo, useState } from "react";
import Header from "@/components/layout/header";
import "./riwayat.css";

type LogItem = {
  id: number;
  username: string | null;
  unit: string | null;
  menu: string | null;
  aksi: string | null;
  keterangan: string | null;
  waktu_akses: string | null;
  ip_address: string | null;
  user_agent: string | null;
};

export default function RiwayatPage() {
  const [data, setData] = useState<LogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const pageSize = 25;

  async function loadData() {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();

      if (from) params.set("from", from);
      if (to) params.set("to", to);

      const response = await fetch(`/api/riwayat?${params.toString()}`, {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Gagal mengambil data.");
      }

      setData(result.data || []);
      setPage(1);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const filteredData = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) return data;

    return data.filter((item) =>
      [
        item.username,
        item.unit,
        item.menu,
        item.aksi,
        item.keterangan,
        item.ip_address,
        item.user_agent,
      ]
        .join(" ")
        .toLowerCase()
        .includes(keyword)
    );
  }, [data, search]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const pageData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  function formatDate(value: string | null) {
    if (!value) return "-";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  }

  function exportCSV() {
    const headers = [
      "No",
      "Waktu Akses",
      "Username",
      "Unit",
      "Menu",
      "Aksi",
      "Keterangan",
      "IP Address",
      "User Agent",
    ];

    const rows = filteredData.map((item, index) => [
      index + 1,
      formatDate(item.waktu_akses),
      item.username,
      item.unit,
      item.menu,
      item.aksi,
      item.keterangan,
      item.ip_address,
      item.user_agent,
    ]);

    const escapeCSV = (value: unknown) => {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    };

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "riwayat-akses-sitijo.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  async function copyTable() {
    const headers = [
      "No",
      "Waktu Akses",
      "Username",
      "Unit",
      "Menu",
      "Aksi",
      "Keterangan",
      "IP Address",
      "User Agent",
    ];

    const rows = filteredData.map((item, index) => [
      index + 1,
      formatDate(item.waktu_akses),
      item.username,
      item.unit,
      item.menu,
      item.aksi,
      item.keterangan,
      item.ip_address,
      item.user_agent,
    ]);

    const text = [headers, ...rows]
      .map((row) => row.join("\t"))
      .join("\n");

    await navigator.clipboard.writeText(text);
    alert("Tabel berhasil disalin.");
  }

  function resetFilter() {
    setFrom("");
    setTo("");
    setSearch("");
    setPage(1);

    // Ambil ulang seluruh data tanpa filter tanggal.
    fetch("/api/riwayat?", { cache: "no-store" })
      .then((response) => response.json())
      .then((result) => {
        if (result.data) setData(result.data);
      })
      .catch(() => {
        setError("Gagal memuat ulang data riwayat.");
      });
  }

  return (
    <>
      <Header />

      <main className="riwayat-page">
        <div className="riwayat-container">
          {/* HERO - SELARAS DENGAN HALAMAN TAMBAH DATA */}
          <section className="riwayat-hero">
            <div className="riwayat-hero-copy">
              <div className="riwayat-hero-kicker">
                <span className="riwayat-hero-dot" />
                SISTEM INFORMASI INFRASTRUKTUR KOTA YOGYAKARTA
              </div>

              <h1>Riwayat Akses Pengguna</h1>

              <p>
                Pantau aktivitas, autentikasi, dan rekam jejak akses
                pengguna pada WEBGIS SITIJO secara terstruktur.
              </p>
            </div>

            <div className="riwayat-hero-mark" aria-hidden="true">
              <span>↗</span>
            </div>
          </section>

          <section className="riwayat-card">
            <div className="riwayat-card-heading">
              <div className="riwayat-card-icon" aria-hidden="true">
                ◷
              </div>
              <div>
                <h2>Log Aktivitas Pengguna</h2>
                <p>
                  Telusuri dan kelola informasi riwayat akses berdasarkan
                  tanggal maupun kata kunci.
                </p>
              </div>
            </div>

            <div className="riwayat-filter">
              <div className="riwayat-filter-field">
                <label htmlFor="from">Dari Tanggal</label>
                <input
                  id="from"
                  type="date"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                />
              </div>

              <div className="riwayat-filter-field">
                <label htmlFor="to">Sampai Tanggal</label>
                <input
                  id="to"
                  type="date"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                />
              </div>

              <button
                className="riwayat-button primary"
                onClick={loadData}
                disabled={loading}
              >
                ⌕ Filter
              </button>

              <button
                className="riwayat-button secondary"
                onClick={resetFilter}
                disabled={loading}
              >
                ↻ Reset
              </button>
            </div>

            <div className="riwayat-toolbar">
              <div className="riwayat-export">
                <button onClick={copyTable}>Copy</button>
                <button onClick={exportCSV}>Excel / CSV</button>
                <button onClick={() => window.print()}>PDF / Print</button>
              </div>

              <div className="riwayat-search">
                <label htmlFor="search">Search:</label>
                <input
                  id="search"
                  type="search"
                  placeholder="Cari riwayat..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                />
              </div>
            </div>

            {error && <div className="riwayat-error">{error}</div>}

            <div className="riwayat-table-wrap">
              <table className="riwayat-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Waktu Akses</th>
                    <th>Username</th>
                    <th>Unit</th>
                    <th>Menu</th>
                    <th>Aksi</th>
                    <th>Keterangan</th>
                    <th>IP Address</th>
                    <th>User Agent</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={9} className="riwayat-empty">
                        Memuat riwayat akses...
                      </td>
                    </tr>
                  ) : pageData.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="riwayat-empty">
                        Tidak ada data riwayat.
                      </td>
                    </tr>
                  ) : (
                    pageData.map((item, index) => (
                      <tr key={item.id}>
                        <td>
                          {(currentPage - 1) * pageSize + index + 1}
                        </td>
                        <td>{formatDate(item.waktu_akses)}</td>
                        <td>{item.username || "-"}</td>
                        <td>{item.unit || "-"}</td>
                        <td>{item.menu || "-"}</td>
                        <td>{item.aksi || "-"}</td>
                        <td>{item.keterangan || "-"}</td>
                        <td>{item.ip_address || "-"}</td>
                        <td className="riwayat-user-agent">
                          {item.user_agent || "-"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="riwayat-pagination">
              <span>
                Menampilkan{" "}
                {filteredData.length === 0
                  ? 0
                  : (currentPage - 1) * pageSize + 1}
                {" "}sampai{" "}
                {Math.min(
                  currentPage * pageSize,
                  filteredData.length
                )}
                {" "}dari {filteredData.length} data
              </span>

              <div className="riwayat-page-buttons">
                <button
                  disabled={currentPage <= 1}
                  onClick={() => setPage(currentPage - 1)}
                >
                  Sebelumnya
                </button>

                <span>
                  {currentPage} / {totalPages}
                </span>

                <button
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage(currentPage + 1)}
                >
                  Berikutnya
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
