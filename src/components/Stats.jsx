import React, { useContext } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import StyledText from "./StyledText";
import { UserContext } from "../context/user";
import theme from "../theme";

function Stats() {
  const { state: user, resetStatsUser } = useContext(UserContext);

  const pct = Number(user?.porciento);
  const formattedPct = Number.isFinite(pct) ? pct.toFixed(2) : "0.00";

  return (
    <View style={styles.container}>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{user?.correctas ?? 0}</Text>
        <StyledText fontSize="subheading" fontWeight="bold">
          Correctas
        </StyledText>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{user?.fallidas ?? 0}</Text>
        <StyledText fontSize="subheading" fontWeight="bold">
          Incorrectas
        </StyledText>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{formattedPct}</Text>
        <StyledText fontSize="subheading" fontWeight="bold">
          % aciertos
        </StyledText>
      </View>
      <Pressable
        onPress={resetStatsUser}
        style={({ pressed }) => [
          styles.resetButton,
          {
            backgroundColor: pressed
              ? theme.colors.buttonPressed
              : theme.colors.background,
          },
        ]}
      >
        <StyledText> Reset </StyledText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    marginTop: 50,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    marginBottom: 5,
  },
  resetButton: {
    borderRadius: 33,
  },
});

export default Stats;
