import React, { useContext, useLayoutEffect } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { SimpleLineIcons, Ionicons } from "@expo/vector-icons";
import Preguntas from "../components/Preguntas";
import { UserContext } from "../context/user";
import { getNextPreguntaId, sanitizePreguntaId } from "../utils";
import theme from "../theme";

const Main = () => {
  const navigation = useNavigation();
  const { params } = useRoute();
  const { state: user } = useContext(UserContext);

  const preguntaId = sanitizePreguntaId(params?.preguntaId);
  const isRandom = user?.random === 1;

  useLayoutEffect(() => {
    const nextPreguntaId = getNextPreguntaId(preguntaId, isRandom);
    navigation.setOptions({
      headerLeft: () => (
        <Pressable
          onPress={() => navigation.navigate("Settings")}
          style={styles.header}
        >
          <SimpleLineIcons
            name="settings"
            size={24}
            color={theme.colors.black}
          />
        </Pressable>
      ),
      headerRight: () => (
        <Pressable
          onPress={() =>
            navigation.navigate("Main", { preguntaId: nextPreguntaId })
          }
          style={styles.header}
        >
          <Ionicons
            name="chevron-forward"
            size={24}
            color={theme.colors.black}
          />
        </Pressable>
      ),
      headerTitle: "Pregunta #" + preguntaId,
    });
  }, [navigation, preguntaId, isRandom]);

  return (
    <View style={styles.container}>
      <Preguntas />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: "center",
  },
  header: {
    marginHorizontal: 15,
  },
});

export default Main;