
type LogAksesParams = {
  menu: string;
  aksi:
    | "Lihat Halaman"
    | "Lihat Detail"
    | "Buka Halaman Edit"
    | "Buka Halaman Tambah"
    | "Tambah Data"
    | "Edit Data"
    | "Hapus Data"
    | "Download"
    | "Akses Ditolak"
    | "Login Berhasil"
    | "Login Gagal"
    | "Submit Form";
  keterangan?: string;
};

export async function catatAkses({
  menu,
  aksi,
  keterangan = "",
}: LogAksesParams) {
  try {
    const response = await fetch("/api/log-akses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        menu,
        aksi,
        keterangan,
      }),
    });

    if (!response.ok) {
      const result = await response.json().catch(() => null);

      console.error(
        "Gagal mencatat log akses:",
        result?.message || response.status
      );

      return false;
    }

    return true;
  } catch (error) {
    console.error("Log akses gagal dikirim:", error);
    return false;
  }
}
