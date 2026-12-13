import {
  createContext,
  useEffect,
  useReducer,
} from "react";
import { getUser, updateNameUser, updateNoticifacionesUser, updateRandomUser, updateStatsUser, updateVibracionesUser } from "../database/db";
async function fetchUsers() {
  return await getUser(1);
}

const initialState = {
  id: 1,
  nombre: "",
  correctas: 0,
  fallidas: 0,
  porciento: "0",
  random: 0,
  notificaciones: 1,
  vibraciones: 1,
};

const loadUser = async () => {
  try {
    const user = await fetchUsers();
    return user;
  } catch (error) {
    if (__DEV__) {
      console.warn(error);
    }
    return null;
  }
};

export const UserContext = createContext();

const reducer = (state, action) => {
  const { type, payload } = action;
  switch (type) {
    case "GET_USER": {
      return payload || state;
    }
    case "UPDATE_STATS": {
      const prevCorrectas = Number(state.correctas) || 0;
      const prevFallidas = Number(state.fallidas) || 0;
      const correctas = payload ? prevCorrectas + 1 : prevCorrectas;
      const fallidas = payload ? prevFallidas : prevFallidas + 1;
      const totalAnswered = correctas + fallidas;
      const porciento = totalAnswered > 0 ? (correctas * 100) / totalAnswered : 0;

      updateStatsUser(correctas, fallidas, porciento);

      const newState = {
        ...state,
        correctas: correctas,
        fallidas: fallidas,
        porciento: porciento,
      };

      return newState;
    }
    case "RESET_STATS": {
      updateStatsUser(0, 0, 0);
      const newState = { ...state, correctas: 0, fallidas: 0, porciento: 0 };
      return newState;
    }
    case "UPDATE_RANDOM": {
      const safeRandom = payload ? 1 : 0;
      const newState = { ...state, random: safeRandom };
      updateRandomUser(safeRandom);
      return newState;
    }
    case "UPDATE_NOTIFY": {
      const safeNotify = payload ? 1 : 0;
      const newState = { ...state, notificaciones: safeNotify };
      updateNoticifacionesUser(safeNotify);
      return newState;
    }
    case "UPDATE_VIBRATE": {
      const safeVibrate = payload ? 1 : 0;
      const newState = { ...state, vibraciones: safeVibrate };
      updateVibracionesUser(safeVibrate);
      return newState;
    }
    case "UPDATE_NAME": {
      const safeName = String(payload ?? "").trim().slice(0, 50);
      updateNameUser(safeName);
      const newState = { ...state, nombre: safeName };
      return newState;
    }
  }
  return state;
};

export const Provider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const updateStatsUser = (isCorrect) =>
    dispatch({ type: "UPDATE_STATS", payload: isCorrect });
  const resetStatsUser = () => dispatch({ type: "RESET_STATS" });
  const updateNameUser = (name) =>
    dispatch({ type: "UPDATE_NAME", payload: name });
  const updateRandomUser = (random) =>
    dispatch({ type: "UPDATE_RANDOM", payload: random });
  const updateNotificacionesUser = (notify) =>
    dispatch({ type: "UPDATE_NOTIFY", payload: notify });
  const updateVibracionesUser = (vibrate) =>
    dispatch({ type: "UPDATE_VIBRATE", payload: vibrate });

  useEffect(() => {
    let isMounted = true;
    async function fetchData() {
      const profileData = await loadUser();
      if (isMounted && profileData) {
        dispatch({ type: "GET_USER", payload: profileData });
      }
    }
    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <UserContext.Provider
      value={{
        state,
        updateStatsUser,
        resetStatsUser,
        updateNameUser,
        updateRandomUser,
        updateNotificacionesUser,
        updateVibracionesUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
