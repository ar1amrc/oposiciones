import React, { useContext } from "react";
import { StyleSheet, View } from "react-native";
import { UserContext } from "../context/user";
import Stats from "../components/Stats";
import SettingsMain from "../components/SettingsMain";
import SettingsTriggers from "../components/SettingsTriggers";
import theme from "../theme";

const Settings = () => {
  const { state: user } = useContext(UserContext);

  if (!user) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.margin}>
        <SettingsMain />
        <SettingsTriggers />
        <Stats />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: "center",
  },
  margin: {
    marginHorizontal: 25,
  },
});

export default Settings;
