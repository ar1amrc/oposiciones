import * as SQLite from "expo-sqlite";
import {
  countPreguntas,
  countUser,
  createPreguntaTable,
  createUserTable,
  getPreguntaQuery,
  getUserQuery,
  insertPreguntas,
  insertUser,
  updatNotificacionesUserQuery,
  updateNameUserQuery,
  updateRandomUserQuery,
  updateStatsUserQuery,
  updateVibracionUserQuery,
} from "./queries";

const DB_NAME = "oposiciones.db";
let dbPromise = null;

async function getDb() {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync(DB_NAME).catch((error) => {
      dbPromise = null;
      throw error;
    });
  }
  return dbPromise;
}

export const createDatabase = async () => {
  const db = await getDb();
  await db.execAsync(createPreguntaTable);
  await db.execAsync(createUserTable);

  const preguntasRow = await db.getFirstAsync(countPreguntas);
  if (Number(preguntasRow?.count) === 0) {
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
  const db = await getDb();
  return (await db.getFirstAsync(getPreguntaQuery, [safeId])) ?? null;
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
  try {
    const db = await getDb();
    await db.runAsync(updateNameUserQuery, [safeName]);
  } catch (error) {
    if (__DEV__) console.warn(error?.message ?? error);
  }
};

export const updateRandomUser = async (random) => {
  const safeRandom = random ? 1 : 0;
  try {
    const db = await getDb();
    await db.runAsync(updateRandomUserQuery, [safeRandom]);
  } catch (error) {
    if (__DEV__) console.warn(error?.message ?? error);
  }
};

export const updateVibracionesUser = async (vibrate) => {
  const safeVibrate = vibrate ? 1 : 0;
  try {
    const db = await getDb();
    await db.runAsync(updateVibracionUserQuery, [safeVibrate]);
  } catch (error) {
    if (__DEV__) console.warn(error?.message ?? error);
  }
};

export const updateNoticifacionesUser = async (notify) => {
  const safeNotify = notify ? 1 : 0;
  try {
    const db = await getDb();
    await db.runAsync(updatNotificacionesUserQuery, [safeNotify]);
  } catch (error) {
    if (__DEV__) console.warn(error?.message ?? error);
  }
};

export const updateStatsUser = async (correctas, fallidas, porciento) => {
  const safeCorrectas = Number.isFinite(Number(correctas)) ? Number(correctas) : 0;
  const safeFallidas = Number.isFinite(Number(fallidas)) ? Number(fallidas) : 0;
  const safePorciento = String(Number.isFinite(Number(porciento)) ? Number(porciento) : 0);

  try {
    const db = await getDb();
    await db.runAsync(updateStatsUserQuery, [safeCorrectas, safeFallidas, safePorciento]);
  } catch (error) {
    if (__DEV__) console.warn(error?.message ?? error);
  }
};
