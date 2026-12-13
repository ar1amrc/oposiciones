import React, { useEffect, useState } from "react";
import * as SplashScreen from "expo-splash-screen";
import Navigation from "./src/wrappers/Navigation";
import { createDatabase } from "./src/database/db";
import { Provider } from "./src/context/user";

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        await createDatabase();
      } catch (e) {
        if (__DEV__) {
          console.warn(e);
        }
      } finally {
        setAppIsReady(true);
        await SplashScreen.hideAsync().catch(() => {});
      }
    }

    prepare();
  }, []);

  if (!appIsReady) {
    return null;
  }

  return (
    <Provider>
      <Navigation />
    </Provider>
  );
}