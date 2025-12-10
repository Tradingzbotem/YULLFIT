import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    // 1) metadane połączenia
    const meta = await prisma.$queryRawUnsafe<any[]>(`
      select
        current_database()     as db,
        current_schema()       as schema,
        inet_server_addr()::text as host_ip
    `);

    // 2) z jakiego dokładnie hosta korzystamy wg ENV
    const dbUrl = process.env.POSTGRES_URL || process.env.DATABASE_URL || "";
    const hostFromEnv = dbUrl.split("@")[1]?.split("/")[0] || null;

    // 3) czy w TABELI, do której łączy się PROD, faktycznie jest kolumna `surname`
    const cols = await prisma.$queryRawUnsafe<any[]>(`
      select column_name
      from information_schema.columns
      where table_schema = 'public' and table_name in ('users','User')
      order by table_name, ordinal_position
    `);

    return NextResponse.json({
      ok: true,
      db: "up",
      meta: meta?.[0],
      hostFromEnv,
      columnsFound: cols.map((c: any) => c.column_name),
    });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: String(e?.message ?? e) }, { status: 500 });
  }
}


