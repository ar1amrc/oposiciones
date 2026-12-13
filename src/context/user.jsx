import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from "react";
import {
  getUser,
  updateNameUser as updateNameUserDb,
  updateNotificacionesUser as updateNotificacionesUserDb,
  updateRandomUser as updateRandomUserDb,
  updateStatsUser as updateStatsUserDb,
  updateVibracionesUser as updateVibracionesUserDb,
} from "../database/db";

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
    return await getUser(1);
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
    case "SET_STATS": {
      return {
        ...state,
        correctas: payload.correctas,
        fallidas: payload.fallidas,
        porciento: payload.porciento,
      };
    }
    case "RESET_STATS": {
      return { ...state, correctas: 0, fallidas: 0, porciento: 0 };
    }
    case "UPDATE_RANDOM": {
      return { ...state, random: payload };
    }
    case "UPDATE_NOTIFY": {
      return { ...state, notificaciones: payload };
    }
    case "UPDATE_VIBRATE": {
      return { ...state, vibraciones: payload };
    }
    case "UPDATE_NAME": {
      return { ...state, nombre: payload };
    }
    default:
      return state;
  }
};

export const Provider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const stateRef = useRef(initialState);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const updateStatsUser = useCallback((isCorrect) => {
    const prevCorrectas = Number(stateRef.current.correctas) || 0;
    const prevFallidas = Number(stateRef.current.fallidas) || 0;
    const correctas = isCorrect ? prevCorrectas + 1 : prevCorrectas;
    const fallidas = isCorrect ? prevFallidas : prevFallidas + 1;
    const totalAnswered = correctas + fallidas;
    const porciento = totalAnswered > 0 ? (correctas * 100) / totalAnswered : 0;

    stateRef.current = {
      ...stateRef.current,
      correctas,
      fallidas,
      porciento,
    };

    dispatch({
      type: "SET_STATS",
      payload: { correctas, fallidas, porciento },
    });
    updateStatsUserDb(correctas, fallidas, porciento);
  }, []);

  const resetStatsUser = useCallback(() => {
    stateRef.current = {
      ...stateRef.current,
      correctas: 0,
      fallidas: 0,
      porciento: 0,
    };
    dispatch({ type: "RESET_STATS" });
    updateStatsUserDb(0, 0, 0);
  }, []);

  const updateNameUser = useCallback((name) => {
    const safeName = String(name ?? "").trim().slice(0, 50);
    dispatch({ type: "UPDATE_NAME", payload: safeName });
    updateNameUserDb(safeName);
  }, []);

  const updateRandomUser = useCallback((random) => {
    const safeRandom = random ? 1 : 0;
    dispatch({ type: "UPDATE_RANDOM", payload: safeRandom });
    updateRandomUserDb(safeRandom);
  }, []);

  const updateNotificacionesUser = useCallback((notify) => {
    const safeNotify = notify ? 1 : 0;
    dispatch({ type: "UPDATE_NOTIFY", payload: safeNotify });
    updateNotificacionesUserDb(safeNotify);
  }, []);

  const updateVibracionesUser = useCallback((vibrate) => {
    const safeVibrate = vibrate ? 1 : 0;
    dispatch({ type: "UPDATE_VIBRATE", payload: safeVibrate });
    updateVibracionesUserDb(safeVibrate);
  }, []);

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

  const contextValue = useMemo(
    () => ({
      state,
      updateStatsUser,
      resetStatsUser,
      updateNameUser,
      updateRandomUser,
      updateNotificacionesUser,
      updateVibracionesUser,
    }),
    [
      state,
      updateStatsUser,
      resetStatsUser,
      updateNameUser,
      updateRandomUser,
      updateNotificacionesUser,
      updateVibracionesUser,
    ]
  );

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
};
