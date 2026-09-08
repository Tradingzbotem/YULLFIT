import { DB_URL } from "@/lib/env";
// fs imported only for potential future use; keep minimal imports to avoid unused
import fsp from "fs/promises";
import path from "path";

export type TableName =
  | "sleep"
  | "notes"
  | "trainings"
  | "foods"
  | "water"
  | "measures"
  | "goals"
  | "chat"
  | "profile"
  | "days"
  | "relations";

type Order = "asc" | "desc";

export interface ListOptions {
  limit?: number;
  from?: string; // YYYY-MM-DD
  to?: string; // YYYY-MM-DD
  order?: Order;
}

export interface DbRecord<Payload = unknown> {
  id: string;
  user_id: string;
  payload: Payload;
  date: string; // YYYY-MM-DD
  created_at: string; // ISO string
}

export interface DbAdapter {
  saveEntry<T = unknown>(
    userId: string,
    table: TableName,
    data: T
  ): Promise<DbRecord<T>>;
  listEntries<T = unknown>(
    userId: string,
    table: TableName,
    opts?: ListOptions
  ): Promise<Array<DbRecord<T>>>;
  deleteEntry(
    userId: string,
    table: TableName,
    id: string
  ): Promise<boolean>;
  getEntry<T = unknown>(
    userId: string,
    table: TableName,
    id: string
  ): Promise<DbRecord<T> | null>;
  updateEntry<T = unknown>(
    userId: string,
    table: TableName,
    id: string,
    data: T
  ): Promise<DbRecord<T> | null>;
  listUsers(table: TableName): Promise<string[]>;
  deleteAllForUser(userId: string): Promise<void>;
}

const TABLES: TableName[] = [
  "sleep",
  "notes",
  "trainings",
  "foods",
  "water",
  "measures",
  "goals",
  "chat",
  "profile",
  "days",
  "relations",
];

// -----------------------------
// Utility helpers
// -----------------------------

function ensureDateString(input?: unknown): string {
  if (typeof input === "string" && input.length >= 8) return input;
  const now = new Date();
  // Use local calendar date for day-based logs to avoid timezone shift
  const offsetMin = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offsetMin * 60_000);
  return local.toISOString().slice(0, 10);
}

function generateId(): string {
  const maybeCrypto = (globalThis as unknown as { crypto?: { randomUUID?: () => string } }).crypto;
  const randomUUID = maybeCrypto?.randomUUID;
  if (typeof randomUUID === 'function') return randomUUID();
  return `id_${Math.random().toString(36).slice(2)}_${Date.now()}`;
}

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

function calendarDateFromJs(value: Date): string {
  const utcMidnight =
    value.getUTCHours() === 0 &&
    value.getUTCMinutes() === 0 &&
    value.getUTCSeconds() === 0 &&
    value.getUTCMilliseconds() === 0;
  if (utcMidnight) return value.toISOString().slice(0, 10);
  return `${value.getFullYear()}-${pad2(value.getMonth() + 1)}-${pad2(value.getDate())}`;
}

function normalizeRecordDate(date: unknown): string {
  if (typeof date === "string") {
    const ymd = /^(\d{4}-\d{2}-\d{2})/.exec(date);
    if (ymd) return ymd[1];
    const parsed = new Date(date);
    if (!Number.isNaN(parsed.getTime())) return calendarDateFromJs(parsed);
    return date;
  }
  try {
    return calendarDateFromJs(new Date(date as Date));
  } catch {
    return String(date);
  }
}

function compareByDateAndCreatedAt(a: DbRecord, b: DbRecord, order: Order): number {
  const dir = order === "asc" ? 1 : -1;
  if (a.date < b.date) return -1 * dir;
  if (a.date > b.date) return 1 * dir;
  if (a.created_at < b.created_at) return -1 * dir;
  if (a.created_at > b.created_at) return 1 * dir;
  return 0;
}

// -----------------------------
// File adapter
// -----------------------------

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "user-data.json");

type FileDbShape = Record<TableName, Record<string, DbRecord[]>>; // table -> userId -> records

async function readFileDb(): Promise<FileDbShape> {
  try {
    await fsp.mkdir(DATA_DIR, { recursive: true });
    await fsp.access(DATA_FILE).catch(async () => {
      const initial: FileDbShape = {
        sleep: {},
        notes: {},
        trainings: {},
        foods: {},
        water: {},
        measures: {},
        goals: {},
        chat: {},
        profile: {},
        days: {},
        relations: {},
      };
      await fsp.writeFile(DATA_FILE, JSON.stringify(initial, null, 2), "utf8");
    });
    const raw = await fsp.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    // Ensure shape has all tables
    for (const table of TABLES) {
      if (!parsed[table]) parsed[table] = {};
    }
    return parsed as FileDbShape;
  } catch (err) {
    throw new Error(`Failed to read local DB file: ${String(err)}`);
  }
}

async function writeFileDb(db: FileDbShape): Promise<void> {
  try {
    await fsp.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf8");
  } catch (err) {
    throw new Error(`Failed to write local DB file: ${String(err)}`);
  }
}

function createFileAdapter(): DbAdapter {
  return {
    async saveEntry(userId, table, data) {
      const db = await readFileDb();
      const nowIso = new Date().toISOString();
      const entry: DbRecord = {
        id: generateId(),
        user_id: userId,
        payload: data,
        date: ensureDateString((data as { date?: string })?.date),
        created_at: nowIso,
      };
      const tableMap = db[table] ?? (db[table] = {} as Record<string, DbRecord[]>);
      const userArray = tableMap[userId] ?? (tableMap[userId] = []);
      userArray.push(entry);
      await writeFileDb(db);
      return entry as DbRecord<typeof data>;
    },
    async listEntries<T = unknown>(
      userId: string,
      table: TableName,
      opts?: ListOptions
    ): Promise<Array<DbRecord<T>>> {
      const order: Order = opts?.order ?? "desc";
      const limit = opts?.limit ?? undefined;
      const from = opts?.from;
      const to = opts?.to;
      const db = await readFileDb();
      const list = (db[table]?.[userId] ?? [])
        .filter((r) => (from ? r.date >= from : true))
        .filter((r) => (to ? r.date <= to : true))
        .sort((a, b) => compareByDateAndCreatedAt(a, b, order));
      const sliced = typeof limit === "number" ? list.slice(0, limit) : list;
      return sliced as Array<DbRecord<T>>;
    },
    async deleteEntry(userId: string, table: TableName, id: string): Promise<boolean> {
      const db = await readFileDb();
      const tableMap = db[table] ?? (db[table] = {} as Record<string, DbRecord[]>);
      const userArray = tableMap[userId] ?? (tableMap[userId] = []);
      const before = userArray.length;
      const after = userArray.filter((r) => r.id !== id);
      tableMap[userId] = after;
      const changed = after.length !== before;
      if (changed) await writeFileDb(db);
      return changed;
    },
    async getEntry<T = unknown>(userId: string, table: TableName, id: string): Promise<DbRecord<T> | null> {
      const db = await readFileDb();
      const row = (db[table]?.[userId] ?? []).find((r) => r.id === id);
      return (row as DbRecord<T> | undefined) ?? null;
    },
    async updateEntry<T = unknown>(
      userId: string,
      table: TableName,
      id: string,
      data: T
    ): Promise<DbRecord<T> | null> {
      const db = await readFileDb();
      const tableMap = db[table] ?? (db[table] = {} as Record<string, DbRecord[]>);
      const userArray = tableMap[userId] ?? (tableMap[userId] = []);
      const index = userArray.findIndex((r) => r.id === id);
      if (index < 0) return null;
      const updated: DbRecord<T> = {
        ...userArray[index],
        payload: data,
        date: ensureDateString((data as { date?: string })?.date),
      };
      userArray[index] = updated;
      await writeFileDb(db);
      return updated;
    },
    async listUsers(table: TableName): Promise<string[]> {
      const db = await readFileDb();
      const tableMap = db[table] ?? {};
      return Object.keys(tableMap);
    },
    async deleteAllForUser(userId: string): Promise<void> {
      const db = await readFileDb();
      let changed = false;
      for (const table of TABLES) {
        if (db[table]?.[userId]) {
          delete db[table][userId];
          changed = true;
        }
      }
      if (changed) await writeFileDb(db);
    },
  };
}

// -----------------------------
// Postgres adapter
// -----------------------------

type PgClient = {
  connect: () => Promise<void>;
  query: (text: string, params?: unknown[]) => Promise<{ rows: Array<{ id: string; user_id: string; payload: unknown; date: string; created_at: string | Date }> }>;
};

type PgEnv = {
  client: PgClient;
  ready: Promise<void>;
};

let pgEnvPromise: Promise<PgEnv> | null = null;

function getPgUrl(): string | undefined {
  return DB_URL || process.env.POSTGRES_URL_NON_POOLING || process.env.NEON_DATABASE_URL;
}

async function initPg(): Promise<PgEnv> {
  // Dynamic import to keep client code out of the browser bundle
  const { Client } = await import("pg");
  const connectionString = getPgUrl();
  if (!connectionString) {
    throw new Error("POSTGRES_PRISMA_URL connection string is not set");
  }
  const client: PgClient = new Client({
    connectionString,
  }) as unknown as PgClient;
  await client.connect();

  // Create homogenous tables with the same structure
  const createSql = (table: TableName) => `
    CREATE TABLE IF NOT EXISTS ${table} (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      payload JSONB NOT NULL,
      date DATE NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );`;

  for (const t of TABLES) {
    await client.query(createSql(t));
  }

  return { client, ready: Promise.resolve() };
}

function createPgAdapter(): DbAdapter {
  if (!pgEnvPromise) pgEnvPromise = initPg();
  return {
    async saveEntry(userId, table, data) {
      const { client } = await pgEnvPromise!;
      const id = generateId();
      const date = ensureDateString((data as { date?: string })?.date);
      const insert = `INSERT INTO ${table} (id, user_id, payload, date) VALUES ($1, $2, $3, $4) RETURNING id, user_id, payload, date, created_at`;
      const res = await client.query(insert, [id, userId, data, date]);
      const row = res.rows[0];
      // Normalize created_at to ISO string
      row.created_at = new Date(row.created_at).toISOString();
      // Ensure date is a YYYY-MM-DD string for React rendering
      // Postgres client may return Date object for DATE type depending on parsers
      if (row) {
        row.date = normalizeRecordDate(row.date);
      }
      return row as DbRecord<typeof data>;
    },
    async listEntries<T = unknown>(
      userId: string,
      table: TableName,
      opts?: ListOptions
    ): Promise<Array<DbRecord<T>>> {
      const { client } = await pgEnvPromise!;
      const order: Order = opts?.order ?? "desc";
      const limit = opts?.limit;
      const from = opts?.from;
      const to = opts?.to;

      const conditions: string[] = ["user_id = $1"];
      const params: unknown[] = [userId];
      let paramIdx = 2;
      if (from) {
        conditions.push(`date >= $${paramIdx++}`);
        params.push(from);
      }
      if (to) {
        conditions.push(`date <= $${paramIdx++}`);
        params.push(to);
      }
      const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
      const orderBy = `ORDER BY date ${order.toUpperCase()}, created_at ${order.toUpperCase()}`;
      const limitSql = typeof limit === "number" ? `LIMIT ${Math.max(0, limit)}` : "";
      const sql = `SELECT id, user_id, payload, date, created_at FROM ${table} ${where} ${orderBy} ${limitSql}`;
      const res = await client.query(sql, params);
      const rows = res.rows.map((r) => {
        const createdAtIso = new Date(r.created_at).toISOString();
        return {
          ...r,
          date: normalizeRecordDate((r as unknown as { date: unknown }).date),
          created_at: createdAtIso,
        };
      }) as DbRecord[];
      return rows as Array<DbRecord<T>>;
    },
    async deleteEntry(userId: string, table: TableName, id: string): Promise<boolean> {
      const { client } = await pgEnvPromise!;
      const sql = `DELETE FROM ${table} WHERE id = $1 AND user_id = $2`;
      const res = await client.query(sql, [id, userId]);
      // pg Client doesn't always return rowCount on our typed stub; cast to any
      const rowCount = (res as unknown as { rowCount?: number }).rowCount ?? 0;
      return rowCount > 0;
    },
    async getEntry<T = unknown>(userId: string, table: TableName, id: string): Promise<DbRecord<T> | null> {
      const { client } = await pgEnvPromise!;
      const sql = `SELECT id, user_id, payload, date, created_at FROM ${table} WHERE id = $1 AND user_id = $2 LIMIT 1`;
      const res = await client.query(sql, [id, userId]);
      const row = res.rows[0];
      if (!row) return null;
      return {
        ...row,
        date: normalizeRecordDate(row.date),
        created_at: new Date(row.created_at).toISOString(),
      } as DbRecord<T>;
    },
    async updateEntry<T = unknown>(
      userId: string,
      table: TableName,
      id: string,
      data: T
    ): Promise<DbRecord<T> | null> {
      const { client } = await pgEnvPromise!;
      const date = ensureDateString((data as { date?: string })?.date);
      const sql = `UPDATE ${table} SET payload = $3, date = $4 WHERE id = $1 AND user_id = $2 RETURNING id, user_id, payload, date, created_at`;
      const res = await client.query(sql, [id, userId, data, date]);
      const row = res.rows[0];
      if (!row) return null;
      return {
        ...row,
        date: normalizeRecordDate(row.date),
        created_at: new Date(row.created_at).toISOString(),
      } as DbRecord<T>;
    },
    async listUsers(table: TableName): Promise<string[]> {
      const { client } = await pgEnvPromise!;
      const sql = `SELECT DISTINCT user_id FROM ${table}`;
      const res = await client.query(sql);
      return res.rows.map((r) => r.user_id as string);
    },
    async deleteAllForUser(userId: string): Promise<void> {
      const { client } = await pgEnvPromise!;
      for (const table of TABLES) {
        await client.query(`DELETE FROM ${table} WHERE user_id = $1`, [userId]);
      }
    },
  };
}

// -----------------------------
// Public API
// -----------------------------

let cachedAdapter: DbAdapter | null = null;

export function getDb(): DbAdapter {
  if (cachedAdapter) return cachedAdapter;
  const hasPg = !!getPgUrl();
  // Resilient: prefer Postgres, but fall back to file adapter on auth/connect issues
  if (!hasPg) {
    cachedAdapter = createFileAdapter();
    return cachedAdapter;
  }

  function isPgUnavailableError(err: unknown): boolean {
    const anyErr = err as { code?: string; message?: string } | undefined;
    const code = (anyErr?.code ?? '').toUpperCase();
    const msg = String(anyErr?.message ?? err ?? '').toLowerCase();
    // Common cases: wrong password (28P01), unreachable, getaddrinfo, timeouts
    if (code === '28P01' || code === 'P1001') return true;
    if (msg.includes("password authentication failed")) return true;
    if (msg.includes("can't reach database server")) return true;
    if (msg.includes('getaddrinfo') || msg.includes('enotfound') || msg.includes('econnrefused')) return true;
    if (msg.includes('connect') || msg.includes('timeout')) return true;
    return false;
  }

  const pg = createPgAdapter();
  const file = createFileAdapter();
  cachedAdapter = {
    async saveEntry(userId, table, data) {
      try {
        return await pg.saveEntry(userId, table, data);
      } catch (err) {
        if (isPgUnavailableError(err)) {
          // eslint-disable-next-line no-console
          console.error('[db] PG_UNAVAILABLE saveEntry -> falling back to file', { table, err: String((err as Error)?.message ?? err) });
          cachedAdapter = file;
          return file.saveEntry(userId, table, data);
        }
        throw err;
      }
    },
    async listEntries(userId, table, opts) {
      try {
        return await pg.listEntries(userId, table, opts);
      } catch (err) {
        if (isPgUnavailableError(err)) {
          // eslint-disable-next-line no-console
          console.error('[db] PG_UNAVAILABLE listEntries -> falling back to file', { table, err: String((err as Error)?.message ?? err) });
          cachedAdapter = file;
          return file.listEntries(userId, table, opts);
        }
        throw err;
      }
    },
    async deleteEntry(userId, table, id) {
      try {
        return await pg.deleteEntry(userId, table, id);
      } catch (err) {
        if (isPgUnavailableError(err)) {
          // eslint-disable-next-line no-console
          console.error('[db] PG_UNAVAILABLE deleteEntry -> falling back to file', { table, err: String((err as Error)?.message ?? err) });
          cachedAdapter = file;
          return file.deleteEntry(userId, table, id);
        }
        throw err;
      }
    },
    async getEntry(userId, table, id) {
      try {
        return await pg.getEntry(userId, table, id);
      } catch (err) {
        if (isPgUnavailableError(err)) {
          // eslint-disable-next-line no-console
          console.error('[db] PG_UNAVAILABLE getEntry -> falling back to file', { table, err: String((err as Error)?.message ?? err) });
          cachedAdapter = file;
          return file.getEntry(userId, table, id);
        }
        throw err;
      }
    },
    async updateEntry(userId, table, id, data) {
      try {
        return await pg.updateEntry(userId, table, id, data);
      } catch (err) {
        if (isPgUnavailableError(err)) {
          // eslint-disable-next-line no-console
          console.error('[db] PG_UNAVAILABLE updateEntry -> falling back to file', { table, err: String((err as Error)?.message ?? err) });
          cachedAdapter = file;
          return file.updateEntry(userId, table, id, data);
        }
        throw err;
      }
    },
    async listUsers(table) {
      try {
        return await pg.listUsers(table);
      } catch (err) {
        if (isPgUnavailableError(err)) {
          // eslint-disable-next-line no-console
          console.error('[db] PG_UNAVAILABLE listUsers -> falling back to file', { table, err: String((err as Error)?.message ?? err) });
          cachedAdapter = file;
          return file.listUsers(table);
        }
        throw err;
      }
    },
    async deleteAllForUser(userId) {
      try {
        return await pg.deleteAllForUser(userId);
      } catch (err) {
        if (isPgUnavailableError(err)) {
          // eslint-disable-next-line no-console
          console.error('[db] PG_UNAVAILABLE deleteAllForUser -> falling back to file', { err: String((err as Error)?.message ?? err) });
          cachedAdapter = file;
          return file.deleteAllForUser(userId);
        }
        throw err;
      }
    },
  };
  return cachedAdapter;
}

export async function saveEntry<T = unknown>(
  userId: string,
  table: TableName,
  data: T
): Promise<DbRecord<T>> {
  const db = getDb();
  return db.saveEntry<T>(userId, table, data);
}

export async function listEntries<T = unknown>(
  userId: string,
  table: TableName,
  opts?: ListOptions
): Promise<Array<DbRecord<T>>> {
  const db = getDb();
  return db.listEntries<T>(userId, table, opts);
}

export async function listUsers(table: TableName): Promise<string[]> {
  const db = getDb();
  return db.listUsers(table);
}

export async function deleteEntry(
  userId: string,
  table: TableName,
  id: string
): Promise<boolean> {
  const db = getDb();
  return db.deleteEntry(userId, table, id);
}

export async function getEntry<T = unknown>(
  userId: string,
  table: TableName,
  id: string
): Promise<DbRecord<T> | null> {
  const db = getDb();
  return db.getEntry<T>(userId, table, id);
}

export async function updateEntry<T = unknown>(
  userId: string,
  table: TableName,
  id: string,
  data: T
): Promise<DbRecord<T> | null> {
  const db = getDb();
  return db.updateEntry<T>(userId, table, id, data);
}

export async function deleteAllForUser(userId: string): Promise<void> {
  const db = getDb();
  return db.deleteAllForUser(userId);
}


