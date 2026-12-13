import * as SQLite from "expo-sqlite";
import {
  countPreguntas,
  countUser,
  createPreguntaTable,
  createUserTable,
  getPreguntaQuery,
  getUserQuery,
  insertUser,
  updateNameUserQuery,
  updateNotificacionesUserQuery,
  updateRandomUserQuery,
  updateStatsUserQuery,
  updateVibracionUserQuery,
} from "./queries";

const DB_NAME = "oposiciones.db";
let dbPromise = null;
const preguntaCache = new Map();

async function getDb() {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync(DB_NAME);
      try {
        await db.execAsync("PRAGMA journal_mode = WAL;");
      } catch {
        // Ignore if WAL is unsupported in the current environment (e.g. Web WASM).
      }
      return db;
    })().catch((error) => {
      dbPromise = null;
      throw error;
    });
  }
  return dbPromise;
}

async function runUserUpdate(query, params) {
  try {
    const db = await getDb();
    await db.runAsync(query, params);
  } catch (error) {
    if (__DEV__) {
      console.warn(error?.message ?? error);
    }
  }
}

export const createDatabase = async () => {
  const db = await getDb();
  await db.execAsync(createPreguntaTable);
  await db.execAsync(createUserTable);

  const preguntasRow = await db.getFirstAsync(countPreguntas);
  if (Number(preguntasRow?.count) === 0) {
    const { insertPreguntas } = await import("./seedPreguntas");
    await db.withTransactionAsync(async () => {
      await db.execAsync(insertPreguntas.join("\n"));
    });
  }

  const userRow = await db.getFirstAsync(countUser);
  if (Number(userRow?.count) === 0) {
    await db.execAsync(insertUser);
  }
};

export const getPregunta = async (id) => {
  const safeId = Number(id);
  if (!Number.isInteger(safeId) || safeId < 1) {
    return null;
  }

  if (preguntaCache.has(safeId)) {
    return preguntaCache.get(safeId);
  }

  const db = await getDb();
  const row = (await db.getFirstAsync(getPreguntaQuery, [safeId])) ?? null;
  if (row) {
    preguntaCache.set(safeId, row);
  }
  return row;
};

export const getUser = async (id) => {
  const safeId = Number(id);
  if (!Number.isInteger(safeId) || safeId < 1) {
    return null;
  }
  const db = await getDb();
  return (await db.getFirstAsync(getUserQuery, [safeId])) ?? null;
};

export const updateNameUser = async (name) => {
  const safeName = String(name ?? "").trim().slice(0, 50);
  await runUserUpdate(updateNameUserQuery, [safeName]);
};

export const updateRandomUser = async (random) => {
  const safeRandom = random ? 1 : 0;
  await runUserUpdate(updateRandomUserQuery, [safeRandom]);
};

export const updateVibracionesUser = async (vibrate) => {
  const safeVibrate = vibrate ? 1 : 0;
  await runUserUpdate(updateVibracionUserQuery, [safeVibrate]);
};

export const updateNotificacionesUser = async (notify) => {
  const safeNotify = notify ? 1 : 0;
  await runUserUpdate(updateNotificacionesUserQuery, [safeNotify]);
};

export const updateStatsUser = async (correctas, fallidas, porciento) => {
  const safeCorrectas = Number.isFinite(Number(correctas))
    ? Number(correctas)
    : 0;
  const safeFallidas = Number.isFinite(Number(fallidas))
    ? Number(fallidas)
    : 0;
  const safePorciento = String(
    Number.isFinite(Number(porciento)) ? Number(porciento) : 0
  );

  await runUserUpdate(updateStatsUserQuery, [
    safeCorrectas,
    safeFallidas,
    safePorciento,
  ]);
};
