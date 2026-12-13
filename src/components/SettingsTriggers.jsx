import React, { useContext } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import StyledText from "./StyledText";
import { UserContext } from "../context/user";
import theme from "../theme";

function TriggerButton({
  enabled,
  onPress,
  label,
  IconComponent,
  activeIcon,
  inactiveIcon,
}) {
  return (
    <View style={styles.item}>
      <Pressable onPress={onPress}>
        <IconComponent
          name={enabled ? activeIcon : inactiveIcon}
          size={24}
          color={theme.colors.black}
        />
      </Pressable>
      <StyledText fontSize="subheading" fontWeight="bold">
        {label}
      </StyledText>
    </View>
  );
}

function SettingsTriggers() {
  const {
    state: user,
    updateVibracionesUser,
    updateNotificacionesUser,
  } = useContext(UserContext);

  const isNotificationsEnabled = user?.notificaciones === 1;
  const isVibrationEnabled = user?.vibraciones === 1;

  const toggleNotify = () => {
    updateNotificacionesUser(isNotificationsEnabled ? 0 : 1);
  };

  const toggleVibrate = () => {
    updateVibracionesUser(isVibrationEnabled ? 0 : 1);
  };

  return (
    <View style={styles.buttons}>
      <TriggerButton
        enabled={isNotificationsEnabled}
        onPress={toggleNotify}
        label="Notificaciones"
        IconComponent={Ionicons}
        activeIcon="notifications-outline"
        inactiveIcon="notifications-off-outline"
      />
      <TriggerButton
        enabled={isVibrationEnabled}
        onPress={toggleVibrate}
        label="Vibración"
        IconComponent={MaterialCommunityIcons}
        activeIcon="vibrate"
        inactiveIcon="vibrate-off"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    padding: 10,
    marginTop: 20,
  },
  item: {
    alignItems: "center",
  },
});

export default SettingsTriggers;
