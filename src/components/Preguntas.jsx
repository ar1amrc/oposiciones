import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  ToastAndroid,
  Vibration,
  View,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import StyledText from "./StyledText";
import Opcion from "./Opcion";
import StyledButton from "./StyledButton";
import { getPregunta } from "../database/db";
import { UserContext } from "../context/user";
import {
  badText,
  getNextPreguntaId,
  goodText,
  random_text,
  sanitizePreguntaId,
} from "../utils";

const OPTION_KEYS = ["a", "b", "c", "d"];
const initialState = { isLoading: true, isPressed: false, isSelected: false };

const Preguntas = () => {
  const [pregunta, setPregunta] = useState(null);
  const [states, setStates] = useState(initialState);
  const { state: user, updateStatsUser } = useContext(UserContext);
  const navigation = useNavigation();
  const { params } = useRoute();

  const { isLoading, isSelected, isPressed } = states;
  const safeId = sanitizePreguntaId(params?.preguntaId);

  useEffect(() => {
    let isMounted = true;

    getPregunta(safeId)
      .then((value) => {
        if (!isMounted) return;
        setPregunta(value ?? null);
        setStates({
          isLoading: false,
          isPressed: false,
          isSelected: false,
        });
      })
      .catch((error) => {
        if (__DEV__) {
          console.warn(error);
        }
        if (!isMounted) return;
        setStates((prev) => ({ ...prev, isLoading: false }));
      });

    return () => {
      isMounted = false;
    };
  }, [safeId]);

  const handleSelect = useCallback((key) => {
    setStates((prev) => ({ ...prev, isSelected: key }));
  }, []);

  const handlePress = useCallback(() => {
    if (!isSelected || !pregunta) return;
    setStates((prev) => ({ ...prev, isPressed: true }));
    const correcta = pregunta.respuesta.toUpperCase() === isSelected;

    if (Platform.OS === "android" && user?.notificaciones) {
      const message = correcta ? random_text(goodText) : random_text(badText);
      ToastAndroid.showWithGravity(message, ToastAndroid.SHORT, ToastAndroid.TOP);
    }
    if (user?.vibraciones) {
      Vibration.vibrate(correcta ? 350 : 700);
    }

    updateStatsUser(correcta);
  }, [isSelected, pregunta, updateStatsUser, user?.notificaciones, user?.vibraciones]);

  const handleNext = useCallback(() => {
    if (!pregunta) return;
    const nextPreguntaId = getNextPreguntaId(pregunta.id, user?.random === 1);
    navigation.navigate("Main", { preguntaId: nextPreguntaId });
  }, [navigation, pregunta, user?.random]);

  if (isLoading || !pregunta) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const correctAnswer = pregunta.respuesta.toUpperCase();
  const getOptionStatus = (upperKey) => {
    if (isPressed) {
      if (upperKey === correctAnswer) return "ok";
      if (upperKey === isSelected) return "wrong";
      return "default";
    }
    return upperKey === isSelected ? "selected" : "default";
  };

  return (
    <ScrollView
      key={pregunta.id}
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.questionHeader}>
        <StyledText fontSize="title" fontWeight="bold" style={styles.pregunta}>
          {pregunta.pregunta}
        </StyledText>
      </View>
      {OPTION_KEYS.map((optionKey) => {
        const upperKey = optionKey.toUpperCase();
        return (
          <Opcion
            key={optionKey}
            llave={upperKey}
            opcion={pregunta[optionKey]}
            status={getOptionStatus(upperKey)}
            onSelect={handleSelect}
            disabled={isPressed}
          />
        );
      })}
      <StyledButton
        text={isPressed ? "Siguiente" : "Comprobar"}
        pressFn={isPressed ? handleNext : handlePress}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    marginHorizontal: 25,
  },
  scroll: {
    flex: 1,
    marginHorizontal: 25,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 10,
  },
  questionHeader: {
    marginBottom: 8,
  },
  pregunta: {
    marginBottom: 10,
  },
});

export default Preguntas;
