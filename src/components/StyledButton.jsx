import React, { memo } from "react";
import { View, Pressable, StyleSheet } from "react-native";
import StyledText from "./StyledText";
import theme from "../theme";

const StyledButton = ({ text, pressFn }) => {
  return (
    <View style={styles.fixToText}>
      <Pressable
        onPress={pressFn}
        style={({ pressed }) => [
          {
            backgroundColor: pressed
              ? theme.colors.buttonPressed
              : theme.colors.button,
          },
          styles.wrapperCustom,
        ]}
      >
        <StyledText fontSize="subheading" fontWeight="bold">
          {text}
        </StyledText>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  fixToText: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 3,
  },
  wrapperCustom: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    elevation: 5,
  },
});

export default memo(StyledButton);
