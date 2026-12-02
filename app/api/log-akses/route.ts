
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getSession } from "@/lib/auth/session";

export const runtime = "nodejs";

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase =
  supabaseUrl && serviceRoleKey
    ? createClient(supabaseUrl, serviceRoleKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      })
    : null;

type LogAksesPayload = {
  menu?: string;
  aksi?: string;
  keterangan?: string;
};

export async function POST(request: NextRequest) {
  try {
    if (!supabase) {
      console.error("Supabase URL atau Service Role Key belum tersedia.");

      return NextResponse.json(
        { message: "Konfigurasi Supabase belum lengkap." },
        { status: 500 }
      );
    }

    const body = (await request.json()) as LogAksesPayload;

    const menu = String(body.menu ?? "").trim();
    const aksi = String(body.aksi ?? "").trim();
    const keterangan = String(body.keterangan ?? "").trim();

    if (!menu || !aksi) {
      return NextResponse.json(
        { message: "Menu dan aksi wajib diisi." },
        { status: 400 }
      );
    }

    // Ambil user dari session website
    const session = await getSession();

    const username =
      session?.username ||
      session?.user?.username ||
      "guest";

    const unit =
      session?.unit ||
      session?.user?.unit ||
      "guest";

    // Ambil IP dari header proxy
    const forwardedFor = request.headers.get("x-forwarded-for");

    const ipAddress = forwardedFor
      ? forwardedFor.split(",")[0].trim()
      : request.headers.get("x-real-ip") || "Unknown";

    const userAgent =
      request.headers.get("user-agent") || "Unknown";

    // Simpan ke tabel public.log_akses
    const { error } = await supabase
      .from("log_akses")
      .insert({
        username,
        unit,
        menu,
        aksi,
        keterangan: keterangan || null,
        waktu_akses: new Date().toISOString(),
        ip_address: ipAddress,
        user_agent: userAgent,
      });

    if (error) {
      console.error("INSERT LOG AKSES GAGAL:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      return NextResponse.json(
        {
          message: "Gagal menyimpan log akses.",
          error: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Log akses berhasil disimpan.",
    });
  } catch (error) {
    console.error("API LOG AKSES ERROR:", error);

    return NextResponse.json(
      {
        message: "Terjadi kesalahan pada API log akses.",
        error:
          error instanceof Error
            ? error.message
            : String(error),
      },
      { status: 500 }
    );
  }
}
