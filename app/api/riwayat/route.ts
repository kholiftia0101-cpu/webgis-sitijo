
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getSession } from "@/lib/auth/session";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    // Cek session
    const user = await getSession();

    if (!user) {
      return NextResponse.json(
        { message: "Silakan login terlebih dahulu." },
        { status: 401 }
      );
    }

    // Hanya admin yang boleh melihat riwayat
    if (String(user.unit || "").toLowerCase() !== "admin") {
      return NextResponse.json(
        { message: "Akses hanya untuk administrator." },
        { status: 403 }
      );
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      throw new Error("Konfigurasi Supabase belum lengkap.");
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

    const { searchParams } = new URL(request.url);

    const from = searchParams.get("from");
    const to = searchParams.get("to");

    let query = supabase
      .from("log_akses")
      .select(
        "id, username, unit, menu, aksi, keterangan, waktu_akses, ip_address, user_agent"
      )
      .order("waktu_akses", { ascending: false })
      .limit(5000);

    if (from) {
      query = query.gte(
        "waktu_akses",
        `${from}T00:00:00`
      );
    }

    if (to) {
      query = query.lte(
        "waktu_akses",
        `${to}T23:59:59.999`
      );
    }

    const { data, error } = await query;

    if (error) {
      console.error("Riwayat akses error:", error);

      return NextResponse.json(
        { message: "Gagal mengambil riwayat akses." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      data: data || [],
    });
  } catch (error) {
    console.error("API riwayat error:", error);

    return NextResponse.json(
      { message: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
