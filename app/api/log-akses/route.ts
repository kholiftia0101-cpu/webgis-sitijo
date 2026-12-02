
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getSession } from "@/lib/auth/session";

export const runtime = "nodejs";

const ACTIONS = [
  "Lihat Halaman",
  "Lihat Detail",
  "Buka Halaman Edit",
  "Buka Halaman Tambah",
  "Tambah Data",
  "Edit Data",
  "Hapus Data",
  "Download",
  "Akses Ditolak",
  "Login Berhasil",
  "Login Gagal",
  "Submit Form",
] as const;

export async function POST(request: NextRequest) {
  try {
    const user = await getSession();

    const body = await request.json();

    const menu = String(body.menu || "").trim();
    const aksi = String(body.aksi || "").trim();
    const keterangan = String(body.keterangan || "").trim();

    if (!menu || !aksi) {
      return NextResponse.json(
        { message: "Menu dan aksi wajib diisi." },
        { status: 400 }
      );
    }

    if (
      !ACTIONS.includes(
        aksi as (typeof ACTIONS)[number]
      )
    ) {
      return NextResponse.json(
        { message: "Jenis aksi tidak valid." },
        { status: 400 }
      );
    }

    // Aktivitas biasa wajib berasal dari user yang login.
    // Login gagal dapat dicatat sebagai guest.
    if (!user && aksi !== "Login Gagal") {
      return NextResponse.json(
        { message: "Silakan login terlebih dahulu." },
        { status: 401 }
      );
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      throw new Error(
        "Konfigurasi Supabase belum lengkap."
      );
    }

    const supabase = createClient(
      supabaseUrl,
      supabaseKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const forwardedFor =
      request.headers.get("x-forwarded-for");

    const ipAddress =
      forwardedFor?.split(",")[0]?.trim() || null;

    const userAgent =
      request.headers.get("user-agent") || null;

    const { error } = await supabase
      .from("log_akses")
      .insert({
        username: user?.username || "guest",
        unit: user?.unit || "guest",
        menu,
        aksi,
        keterangan,
        waktu_akses: new Date().toISOString(),
        ip_address: ipAddress,
        user_agent: userAgent,
      });

    if (error) {
      console.error("Log akses insert error:", error);

      return NextResponse.json(
        { message: "Gagal menyimpan log akses." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Log akses berhasil disimpan.",
    });
  } catch (error) {
  console.error("ERROR LOG AKSES:", error);

  return NextResponse.json(
    {
      message: "Gagal menyimpan log akses.",
      error:
        error instanceof Error
          ? error.message
          : String(error),
    },
    { status: 500 }
  );
}
}
