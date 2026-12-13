import React, { memo } from "react";
import { Pressable, StyleSheet } from "react-native";
import StyledText from "./StyledText";
import theme from "../theme";

const STATUS_STYLES = {
  ok: { backgroundColor: theme.colors.ok },
  wrong: { backgroundColor: theme.colors.wrong },
  selected: { backgroundColor: theme.colors.selected },
  default: { backgroundColor: theme.colors.lightWhite },
};

const Opcion = ({
  llave,
  opcion,
  status = "default",
  onSelect,
  disabled = false,
}) => {
  return (
    <Pressable
      onPress={() => onSelect(llave)}
      style={[styles.container, STATUS_STYLES[status] || STATUS_STYLES.default]}
      disabled={disabled}
    >
      <StyledText style={styles.texto}>{`${llave}. ${opcion}`}</StyledText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderRadius: 21,
    marginBottom: 10,
    elevation: 3,
  },
  texto: {
    paddingHorizontal: 10,
  },
});

export default memo(Opcion);
