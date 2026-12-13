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

function openDatabase() {
  const DB_NAME = "oposiciones.db";

  const db = SQLite.openDatabase(DB_NAME);
  return db;
}

const db = openDatabase();

const createTables = () =>
  new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          createPreguntaTable,
          null,
          undefined,
          (_, error) => {
            if (__DEV__) console.warn(error);
          }
        );
        tx.executeSql(
          createUserTable,
          null,
          undefined,
          (_, error) => {
            if (__DEV__) console.warn(error);
          }
        );
      },
      (error) => reject(error),
      () => resolve()
    );
  });

const insertData = () =>
  new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          countPreguntas,
          null,
          (_, result) => {
            if (Number(result.rows._array[0]?.count) === 0) {
              insertPreguntas.forEach((value) => {
                tx.executeSql(
                  value,
                  null,
                  undefined,
                  (_, error) => {
                    if (__DEV__) console.warn(error);
                  }
                );
              });
            }
          },
          (_, error) => {
            if (__DEV__) console.warn(error);
          }
        );
        tx.executeSql(
          countUser,
          null,
          (_, result) => {
            if (Number(result.rows._array[0]?.count) === 0) {
              tx.executeSql(
                insertUser,
                null,
                undefined,
                (_, error) => {
                  if (__DEV__) console.warn(error);
                }
              );
            }
          },
          (_, error) => {
            if (__DEV__) console.warn(error);
          }
        );
      },
      (error) => reject(error),
      () => resolve()
    );
  });

export const createDatabase = async () => {
  await createTables();
  await insertData();
};

export const getPregunta = async (id) => {
  const safeId = Number(id);
  if (!Number.isInteger(safeId) || safeId < 1) {
    return null;
  }

  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        getPreguntaQuery,
        [safeId],
        (_, results) => resolve(results.rows._array[0] ?? null),
        (_, error) => reject(error.message)
      );
    });
  });
};

export const getUser = async (id) => {
  const safeId = Number(id);
  if (!Number.isInteger(safeId) || safeId < 1) {
    return null;
  }

  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        getUserQuery,
        [safeId],
        (_, results) => resolve(results.rows._array[0] ?? null),
        (_, error) => reject(error.message)
      );
    });
  });
};

export const updateNameUser = (name) => {
  const safeName = String(name ?? "").trim().slice(0, 50);
  db.transaction((tx) => {
    tx.executeSql(
      updateNameUserQuery,
      [safeName],
      undefined,
      (_, error) => {
        if (__DEV__) console.warn(error.message);
      }
    );
  });
};

export const updateRandomUser = (random) => {
  const safeRandom = random ? 1 : 0;
  db.transaction((tx) => {
    tx.executeSql(
      updateRandomUserQuery,
      [safeRandom],
      undefined,
      (_, error) => {
        if (__DEV__) console.warn(error.message);
      }
    );
  });
};

export const updateVibracionesUser = (vibrate) => {
  const safeVibrate = vibrate ? 1 : 0;
  db.transaction((tx) => {
    tx.executeSql(
      updateVibracionUserQuery,
      [safeVibrate],
      undefined,
      (_, error) => {
        if (__DEV__) console.warn(error.message);
      }
    );
  });
};

export const updateNoticifacionesUser = (notify) => {
  const safeNotify = notify ? 1 : 0;
  db.transaction((tx) => {
    tx.executeSql(
      updatNotificacionesUserQuery,
      [safeNotify],
      undefined,
      (_, error) => {
        if (__DEV__) console.warn(error.message);
      }
    );
  });
};

export const updateStatsUser = (correctas, fallidas, porciento) => {
  const safeCorrectas = Number.isFinite(Number(correctas)) ? Number(correctas) : 0;
  const safeFallidas = Number.isFinite(Number(fallidas)) ? Number(fallidas) : 0;
  const safePorciento = String(Number.isFinite(Number(porciento)) ? Number(porciento) : 0);

  db.transaction((tx) => {
    tx.executeSql(
      updateStatsUserQuery,
      [safeCorrectas, safeFallidas, safePorciento],
      undefined,
      (_, error) => {
        if (__DEV__) console.warn(error.message);
      }
    );
  });
};
