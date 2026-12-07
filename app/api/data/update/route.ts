import { NextRequest, NextResponse } from "next/server";
import { Pool, type PoolClient } from "pg";
import { getSession } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type GlobalWithPool = typeof globalThis & { sitijoUpdatePool?: Pool };

type DbColumn = {
  column_name: string;
  data_type: string;
  udt_name: string;
  is_nullable: string;
  column_default: string | null;
  is_generated: string;
  is_identity: string;
};

function getPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL belum diatur di environment variables.");
  }

  const root = globalThis as GlobalWithPool;
  if (!root.sitijoUpdatePool) {
    root.sitijoUpdatePool = new Pool({
      connectionString,
      ssl:
        connectionString.includes("localhost") ||
        connectionString.includes("127.0.0.1")
          ? undefined
          : { rejectUnauthorized: false },
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 15_000,
    });
  }

  return root.sitijoUpdatePool;
}

const GROUPS = [
  {
    id: "bangunan",
    label: "Bangunan",
    tables: ["kawasan_kumuh", "pembangunan_gedung"],
  },
  {
    id: "atribut_jalan",
    label: "Atribut Jalan",
    tables: [
      "cermin_jalan",
      "kamera_pengawas",
      "lampu_jalan",
      "lampu_lalu_lintas",
      "rambu_lalu_lintas",
      "high_mes_tower",
    ],
  },
  {
    id: "halte",
    label: "Halte",
    tables: ["titik_halte", "jalur_halte_trans"],
  },
  {
    id: "infrastruktur_pendukung",
    label: "Infrastruktur Pendukung",
    tables: [
      "hidran",
      "rantai_pasok",
      "reklame",
      "titik_bench_mark",
      "papan_tanah_negara",
    ],
  },
  {
    id: "jaringan_drainase",
    label: "Jaringan Drainase",
    tables: [
      "inlet",
      "manhole_drainase",
      "sumur_resapan",
      "zona_drainase",
      "saluran_air_hujan",
    ],
  },
  {
    id: "jaringan_fiber_optik",
    label: "Jaringan Fiber Optik",
    tables: ["kabel_fo", "manhole_fo", "tiang_fiber_optik"],
  },
  {
    id: "jaringan_ipal",
    label: "Jaringan Instalasi Pengolahan Air Limbah",
    tables: ["manhole_sal", "pipa_glontor", "pipa_induk", "pipa_lateral"],
  },
  {
    id: "jaringan_jalan",
    label: "Jaringan Jalan",
    tables: [
      "jalan_kota",
      "jalan_lingkungan",
      "jalur_pemandu",
      "jembatan",
      "trotoar",
      "jalan_inspeksi",
      "rumija",
    ],
  },
  {
    id: "jaringan_listrik",
    label: "Jaringan Listrik",
    tables: [
      "tegangan_menengah",
      "tegangan_rendah",
      "rumah_kabel",
      "tiang_listrik",
      "trafo_listrik",
    ],
  },
  {
    id: "jaringan_pdam",
    label: "Jaringan PDAM",
    tables: ["jaringan_pdam"],
  },
  {
    id: "sungai",
    label: "Sungai",
    tables: ["sungai", "talud_code", "titik_talud_sungai"],
  },
] as const;

const LABELS: Record<string, string> = {
  kawasan_kumuh: "Kawasan Kumuh",
  pembangunan_gedung: "Pembangunan Gedung",
  cermin_jalan: "Cermin Jalan",
  kamera_pengawas: "Kamera Pengawas",
  lampu_jalan: "Lampu Jalan",
  lampu_lalu_lintas: "Lampu Lalu Lintas",
  rambu_lalu_lintas: "Rambu Lalu Lintas",
  high_mes_tower: "High Mes Tower",
  titik_halte: "Titik Halte",
  jalur_halte_trans: "Jalur Halte Trans",
  hidran: "Hidran",
  rantai_pasok: "Rantai Pasok",
  reklame: "Reklame",
  titik_bench_mark: "Titik Bench Mark",
  papan_tanah_negara: "Papan Tanah Negara",
  inlet: "Inlet",
  manhole_drainase: "Manhole Drainase",
  sumur_resapan: "Sumur Resapan",
  zona_drainase: "Zona Drainase",
  saluran_air_hujan: "Saluran Air Hujan",
  kabel_fo: "Kabel Fiber Optik",
  manhole_fo: "Manhole Fiber Optik",
  tiang_fiber_optik: "Tiang Fiber Optik",
  manhole_sal: "Manhole Saluran Air Limbah",
  pipa_glontor: "Pipa Glontor",
  pipa_induk: "Pipa Induk",
  pipa_lateral: "Pipa Lateral",
  jalan_kota: "Jalan Kota",
  jalan_inspeksi: "Jalan Inspeksi",
  jalan_lingkungan: "Jalan Lingkungan",
  jalur_pemandu: "Jalur Pemandu",
  jembatan: "Jembatan",
  trotoar: "Trotoar",
  rumija: "Rumija",
  tegangan_menengah: "Jaringan Kabel Listrik Tegangan Menengah",
  tegangan_rendah: "Jaringan Kabel Listrik Tegangan Rendah",
  rumah_kabel: "Rumah Kabel",
  tiang_listrik: "Tiang Listrik",
  trafo_listrik: "Trafo Listrik",
  jaringan_pdam: "Jaringan PDAM",
  sungai: "Sungai",
  talud_code: "Talud Code",
  titik_talud_sungai: "Titik Talud Sungai",
};

// Primary key mengikuti pemetaan yang digunakan pada API versi sebelumnya.
const PRIMARY_KEYS: Record<string, string> = {
  kawasan_kumuh: "id",
  pembangunan_gedung: "id",
  cermin_jalan: "id",
  kamera_pengawas: "id",
  lampu_jalan: "id",
  lampu_lalu_lintas: "id",
  rambu_lalu_lintas: "id",
  high_mes_tower: "id",
  titik_halte: "id",
  jalur_halte_trans: "id",
  hidran: "id",
  rantai_pasok: "id",
  reklame: "id",
  titik_bench_mark: "id",
  papan_tanah_negara: "id",
  inlet: "id",
  manhole_drainase: "id",
  sumur_resapan: "id",
  zona_drainase: "id",
  saluran_air_hujan: "id",
  kabel_fo: "id",
  manhole_fo: "id",
  tiang_fiber_optik: "id",
  manhole_sal: "id",
  pipa_glontor: "id",
  pipa_induk: "id",
  pipa_lateral: "id",
  jalan_kota: "id",
  jalan_lingkungan: "id_jalan",
  jalur_pemandu: "id",
  jembatan: "id",
  trotoar: "id_trotoar",
  jalan_inspeksi: "id",
  rumija: "id",
  tegangan_menengah: "id_tm",
  tegangan_rendah: "id_tr",
  rumah_kabel: "id",
  tiang_listrik: "id",
  trafo_listrik: "id",
  jaringan_pdam: "id_pdam",
  sungai: "id",
  talud_code: "id",
  titik_talud_sungai: "id",
};

const ALLOWED_TABLES = new Set<string>(
  GROUPS.flatMap((group) => [...group.tables]),
);

const GEOMETRY_NAMES = new Set(["geometri", "geom", "geometry", "geojson"]);

const quoteIdent = (value: string) =>
  `"${value.replaceAll('"', '""')}"`;

const jsonError = (message: string, status = 400) =>
  NextResponse.json({ error: message }, { status });

async function requireUser() {
  return await getSession();
}

async function getColumns(
  client: PoolClient,
  table: string,
): Promise<DbColumn[]> {
  const result = await client.query(
    `SELECT
       column_name,
       data_type,
       udt_name,
       is_nullable,
       column_default,
       is_generated,
       is_identity
     FROM information_schema.columns
     WHERE table_schema = 'public'
       AND table_name = $1
     ORDER BY ordinal_position`,
    [table],
  );

  return result.rows as DbColumn[];
}

async function getGeometryColumn(client: PoolClient, table: string) {
  const result = await client.query(
    `SELECT column_name
       FROM information_schema.columns
      WHERE table_schema = 'public'
        AND table_name = $1
        AND (
          udt_name = 'geometry'
          OR column_name IN ('geometri', 'geom', 'geometry')
        )
      ORDER BY
        CASE column_name
          WHEN 'geometri' THEN 0
          WHEN 'geom' THEN 1
          WHEN 'geometry' THEN 2
          ELSE 3
        END
      LIMIT 1`,
    [table],
  );

  return result.rows[0]?.column_name as string | undefined;
}

function getEditableColumns(
  columns: DbColumn[],
  primaryKey: string,
  geometryColumn?: string,
) {
  return columns.filter((column) => {
    const name = column.column_name.toLowerCase();

    return (
      column.column_name !== primaryKey &&
      column.column_name !== geometryColumn &&
      !GEOMETRY_NAMES.has(name) &&
      !column.column_default?.toLowerCase().startsWith("nextval(") &&
      column.is_generated === "NEVER" &&
      column.is_identity !== "YES" &&
      column.udt_name !== "geometry" &&
      column.udt_name !== "geography" &&
      column.udt_name !== "json" &&
      column.udt_name !== "jsonb" &&
      !column.udt_name.startsWith("_")
    );
  });
}

function normalizeValue(value: unknown, column: DbColumn) {
  if (
    value !== null &&
    typeof value !== "string" &&
    typeof value !== "number" &&
    typeof value !== "boolean"
  ) {
    throw new Error(`Nilai kolom "${column.column_name}" memiliki format yang tidak didukung.`);
  }

  if (value === null) {
    if (column.is_nullable === "NO") {
      throw new Error(`Kolom "${column.column_name}" wajib diisi.`);
    }
    return null;
  }

  const textValue = String(value).trim();
  const type = column.data_type.toLowerCase();

  // Input kosong pada kolom angka diperlakukan sebagai NULL jika diperbolehkan.
  if (
    textValue === "" &&
    ["smallint", "integer", "bigint", "numeric", "decimal", "real", "double precision"].includes(type)
  ) {
    if (column.is_nullable === "NO") {
      throw new Error(`Kolom "${column.column_name}" wajib diisi dengan angka.`);
    }
    return null;
  }

  if (["smallint", "integer", "bigint", "numeric", "decimal", "real", "double precision"].includes(type)) {
    if (textValue === "" || !Number.isFinite(Number(textValue))) {
      throw new Error(`Kolom "${column.column_name}" harus berisi angka yang valid.`);
    }
    // Kirim sebagai string agar angka desimal tidak kehilangan presisi di JavaScript.
    return textValue;
  }

  if (type === "boolean") {
    if (typeof value === "boolean") return value;
    const normalized = textValue.toLowerCase();
    if (["true", "t", "1", "yes", "y", "on"].includes(normalized)) return true;
    if (["false", "f", "0", "no", "n", "off"].includes(normalized)) return false;
    throw new Error(`Kolom "${column.column_name}" harus bernilai benar atau salah.`);
  }

  // PostgreSQL menerima string untuk kolom tanggal, waktu, UUID, dan teks.
  return typeof value === "string" ? value : String(value);
}

async function writeAccessLog(
  client: PoolClient,
  user: { username?: string; unit?: string; email?: string },
  action: string,
  detail: string,
  request: NextRequest,
) {
  // Kegagalan log tidak boleh membatalkan perubahan data utama.
  await client.query("SAVEPOINT sitijo_access_log");

  try {
    await client.query(
      `INSERT INTO public.log_akses
        (username, unit, menu, aksi, keterangan, ip_address, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        user.username || user.email || "unknown",
        user.unit || "",
        "update",
        action,
        detail,
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "",
        request.headers.get("user-agent") || "",
      ],
    );
    await client.query("RELEASE SAVEPOINT sitijo_access_log");
  } catch (error) {
    await client.query("ROLLBACK TO SAVEPOINT sitijo_access_log");
    await client.query("RELEASE SAVEPOINT sitijo_access_log");
    console.warn(
      "Log akses tidak tersimpan:",
      error instanceof Error ? error.message : error,
    );
  }
}

function getPaginationValue(value: string | null, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
}

export async function GET(request: NextRequest) {
  const user = await requireUser();
  if (!user) return jsonError("Sesi berakhir. Silakan masuk kembali.", 401);

  const table = request.nextUrl.searchParams.get("table") || "";
  if (!table) return NextResponse.json({ groups: GROUPS, labels: LABELS });
  if (!ALLOWED_TABLES.has(table)) {
    return jsonError("Subkelas tidak diizinkan.", 400);
  }

  const page = getPaginationValue(request.nextUrl.searchParams.get("page"), 1);
  const requestedLimit = getPaginationValue(request.nextUrl.searchParams.get("limit"), 25);
  const limit = Math.min(100, Math.max(10, requestedLimit));
  const search = (request.nextUrl.searchParams.get("search") || "")
    .trim()
    .slice(0, 120);
  const offset = (page - 1) * limit;

  const client = await getPool().connect();

  try {
    const columns = await getColumns(client, table);
    if (!columns.length) {
      return jsonError(`Tabel public.${table} tidak ditemukan.`, 404);
    }

    const pk = PRIMARY_KEYS[table];
    if (!pk || !columns.some((column) => column.column_name === pk)) {
      return jsonError(
        `Primary key untuk tabel "${table}" belum sesuai dengan struktur database.`,
        500,
      );
    }

    const geometryColumn = await getGeometryColumn(client, table);
    const editableColumns = getEditableColumns(columns, pk, geometryColumn);

    const searchable = columns.filter((column) => {
      const name = column.column_name.toLowerCase();
      return (
        !GEOMETRY_NAMES.has(name) &&
        ["text", "character varying", "character", "integer", "bigint", "numeric"].includes(
          column.data_type,
        )
      );
    });

    const whereParts: string[] = [];
    const params: unknown[] = [];

    if (search && searchable.length) {
      const term = `%${search}%`;
      const expressions = searchable.map((column) => {
        params.push(term);
        return `CAST(${quoteIdent(column.column_name)} AS TEXT) ILIKE $${params.length}`;
      });
      whereParts.push(`(${expressions.join(" OR ")})`);
    }

    const whereSql = whereParts.length ? `WHERE ${whereParts.join(" AND ")}` : "";

    const count = await client.query(
      `SELECT COUNT(*)::int AS total
         FROM public.${quoteIdent(table)}
         ${whereSql}`,
      params,
    );
    const total = Number(count.rows[0]?.total || 0);

    const selectFields = columns
      .filter((column) => column.column_name !== geometryColumn)
      .map((column) => quoteIdent(column.column_name));

    if (geometryColumn) {
      selectFields.push(
        `ST_AsGeoJSON(${quoteIdent(geometryColumn)}) AS "__geometry"`,
      );
    }

    const rowParams = [...params, limit, offset];
    const rowsResult = await client.query(
      `SELECT ${selectFields.join(", ")}
         FROM public.${quoteIdent(table)}
         ${whereSql}
        ORDER BY ${quoteIdent(pk)}::text
        LIMIT $${rowParams.length - 1}
        OFFSET $${rowParams.length}`,
      rowParams,
    );

    const rows = rowsResult.rows.map((row) => {
      const { __geometry, ...properties } = row;
      let geometry: unknown = null;

      if (typeof __geometry === "string") {
        try {
          geometry = JSON.parse(__geometry);
        } catch {
          geometry = null;
        }
      } else if (__geometry && typeof __geometry === "object") {
        geometry = __geometry;
      }

      return { ...properties, __geometry: geometry };
    });

    return NextResponse.json({
      table,
      label: LABELS[table] || table,
      primaryKey: pk,
      columns: columns.map((column) => ({
        name: column.column_name,
        type: column.data_type,
        editable: editableColumns.some(
          (item) => item.column_name === column.column_name,
        ),
      })),
      rows,
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
      geometryColumn: geometryColumn || null,
    });
  } catch (error) {
    console.error("GET update data error:", error);
    return jsonError(
      error instanceof Error
        ? error.message
        : "Gagal mengambil data. Periksa koneksi database dan struktur tabel.",
      500,
    );
  } finally {
    client.release();
  }
}

export async function PATCH(request: NextRequest) {
  const user = await requireUser();
  if (!user) return jsonError("Sesi berakhir. Silakan masuk kembali.", 401);

  let body: {
    table?: string;
    id?: string | number;
    values?: Record<string, unknown>;
  };

  try {
    body = await request.json();
  } catch {
    return jsonError("Format permintaan tidak valid.");
  }

  const table = String(body.table || "");
  const id = body.id;
  const values = body.values;

  if (!ALLOWED_TABLES.has(table)) {
    return jsonError("Subkelas tidak diizinkan.");
  }
  if (id === undefined || id === null || String(id).trim() === "") {
    return jsonError("ID data tidak ditemukan.");
  }
  if (!values || typeof values !== "object" || Array.isArray(values)) {
    return jsonError("Tidak ada atribut yang dikirim.");
  }

  const client = await getPool().connect();
  let transactionStarted = false;

  try {
    await client.query("BEGIN");
    transactionStarted = true;

    const columns = await getColumns(client, table);
    if (!columns.length) {
      throw new Error(`Tabel public.${table} tidak ditemukan.`);
    }

    const pk = PRIMARY_KEYS[table];
    if (!pk || !columns.some((column) => column.column_name === pk)) {
      throw new Error(`Primary key untuk tabel "${table}" tidak ditemukan.`);
    }

    const geometryColumn = await getGeometryColumn(client, table);
    const editableColumns = getEditableColumns(columns, pk, geometryColumn);

    // Cocokkan nama kolom tanpa membedakan huruf besar/kecil.
    const columnByLowerName = new Map(
      editableColumns.map((column) => [
        column.column_name.toLowerCase(),
        column,
      ]),
    );

    const entries: Array<[DbColumn, unknown]> = [];

    for (const [key, rawValue] of Object.entries(values)) {
      const column = columnByLowerName.get(key.toLowerCase());
      if (!column) continue;

      const normalizedValue = normalizeValue(rawValue, column);
      entries.push([column, normalizedValue]);
    }

    if (!entries.length) {
      throw new Error(
        "Tidak ada kolom yang dapat diperbarui. Periksa nama atribut yang dikirim dari formulir edit.",
      );
    }

    const setSql = entries
      .map(([column], index) => `${quoteIdent(column.column_name)} = $${index + 1}`)
      .join(", ");

    const params: unknown[] = entries.map(([, value]) => value);
    params.push(String(id));

    const updated = await client.query(
      `UPDATE public.${quoteIdent(table)}
          SET ${setSql}
        WHERE ${quoteIdent(pk)}::text = $${params.length}
        RETURNING ${quoteIdent(pk)}::text AS id`,
      params,
    );

    if (!updated.rowCount) {
      throw new Error(
        `Data dengan ${pk}="${id}" tidak ditemukan pada tabel "${table}".`,
      );
    }

    await writeAccessLog(
      client,
      user as { username?: string; unit?: string; email?: string },
      "Update",
      `Mengubah data ID ${id} di ${table}. Kolom: ${entries
        .map(([column]) => column.column_name)
        .join(", ")}`,
      request,
    );

    await client.query("COMMIT");
    transactionStarted = false;

    return NextResponse.json({
      success: true,
      message: "Data berhasil diperbarui.",
      table,
      id: String(id),
      updatedColumns: entries.map(([column]) => column.column_name),
    });
  } catch (error) {
    if (transactionStarted) {
      try {
        await client.query("ROLLBACK");
      } catch (rollbackError) {
        console.error("Rollback PATCH gagal:", rollbackError);
      }
    }

    console.error("PATCH update data error:", error);

    const message =
      error instanceof Error ? error.message : "Gagal memperbarui data.";

    if (/permission denied/i.test(message)) {
      return jsonError("Database tidak memberikan izin untuk memperbarui data.", 403);
    }

    if (/invalid input syntax|out of range|numeric field overflow/i.test(message)) {
      return jsonError(
        "Format nilai tidak sesuai dengan tipe kolom database. Periksa angka, tanggal, atau nilai boolean.",
        400,
      );
    }

    return jsonError(message, 400);
  } finally {
    client.release();
  }
}

export async function DELETE(request: NextRequest) {
  const user = await requireUser();
  if (!user) return jsonError("Sesi berakhir. Silakan masuk kembali.", 401);

  let body: {
    table?: string;
    id?: string | number;
    nama_penghapus?: string;
    unit_penghapus?: string;
    alasan_penghapusan?: string;
  };

  try {
    body = await request.json();
  } catch {
    return jsonError("Format permintaan tidak valid.");
  }

  const table = String(body.table || "");
  const id = body.id;
  const name = String(body.nama_penghapus || "").trim();
  const unit = String(body.unit_penghapus || "").trim();
  const reason = String(body.alasan_penghapusan || "").trim();

  if (!ALLOWED_TABLES.has(table)) {
    return jsonError("Subkelas tidak diizinkan.");
  }
  if (id === undefined || id === null || String(id).trim() === "") {
    return jsonError("ID data tidak ditemukan.");
  }
  if (!name || !unit || !reason) {
    return jsonError("Nama, unit/bidang, dan alasan penghapusan wajib diisi.");
  }

  const client = await getPool().connect();
  let transactionStarted = false;

  try {
    await client.query("BEGIN");
    transactionStarted = true;

    const columns = await getColumns(client, table);
    const pk = PRIMARY_KEYS[table];

    if (!pk || !columns.some((column) => column.column_name === pk)) {
      throw new Error(`Primary key untuk tabel "${table}" tidak ditemukan.`);
    }

    const removed = await client.query(
      `DELETE FROM public.${quoteIdent(table)}
        WHERE ${quoteIdent(pk)}::text = $1
        RETURNING ${quoteIdent(pk)}::text AS id`,
      [String(id)],
    );

    if (!removed.rowCount) {
      throw new Error("Data tidak ditemukan atau sudah dihapus.");
    }

    await client.query(
      `INSERT INTO public.log_penghapusan (
         subkelas,
         id_data,
         nama_penghapus,
         unit_penghapus,
         alasan_penghapusan,
         waktu
       )
       VALUES ($1, $2, $3, $4, $5, NOW())`,
      [table, String(id), name, unit, reason],
    );

    await writeAccessLog(
      client,
      user as { username?: string; unit?: string; email?: string },
      "Hapus",
      `Menghapus data ID ${id} dari ${table}. Nama: ${name}. Unit: ${unit}. Alasan: ${reason}`,
      request,
    );

    await client.query("COMMIT");
    transactionStarted = false;

    return NextResponse.json({
      success: true,
      message: "Data berhasil dihapus dan alasan penghapusan telah dicatat.",
    });
  } catch (error) {
    if (transactionStarted) {
      try {
        await client.query("ROLLBACK");
      } catch (rollbackError) {
        console.error("Rollback DELETE gagal:", rollbackError);
      }
    }

    console.error("DELETE update data error:", error);

    const message =
      error instanceof Error ? error.message : "Gagal menghapus data.";

    if (/foreign key/i.test(message)) {
      return jsonError(
        "Data tidak dapat dihapus karena masih digunakan oleh data lain.",
        409,
      );
    }
    if (/permission denied/i.test(message)) {
      return jsonError("Database tidak memberikan izin untuk menghapus data.", 403);
    }
    if (/log_penghapusan/i.test(message)) {
      return jsonError(
        "Penghapusan dibatalkan karena tabel log_penghapusan belum tersedia atau strukturnya berbeda.",
        500,
      );
    }

    return jsonError(message, 400);
  } finally {
    client.release();
  }
}
