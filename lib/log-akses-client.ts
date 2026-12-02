
type CatatAksesParams = {
  menu: string;
  aksi: string;
  keterangan?: string;
};

export async function catatAkses({
  menu,
  aksi,
  keterangan = "",
}: CatatAksesParams): Promise<boolean> {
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

    const result = await response.json();

    if (!response.ok) {
      console.error("Gagal mencatat akses:", result);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Request log akses gagal:", error);
    return false;
  }
}
