import React, { useContext, useRef, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import StyledText from "./StyledText";
import { UserContext } from "../context/user";
import theme from "../theme";
import { total } from "../utils";

function SettingsMain() {
  const {
    state: user,
    updateRandomUser,
    updateNameUser,
  } = useContext(UserContext);

  const [draftName, setDraftName] = useState("");
  const [edit, setEdit] = useState(false);
  const [pageInput, setPageInput] = useState("");
  const skipNextEndEditingRef = useRef(false);

  const navigation = useNavigation();
  const isRandomEnabled = user?.random === 1;
  const displayName = user?.nombre ?? "";

  const toggleSwitch = () => {
    updateRandomUser(isRandomEnabled ? 0 : 1);
  };

  const startEditing = () => {
    setDraftName(displayName);
    setEdit(true);
  };

  const saveName = () => {
    const safeName = String(draftName ?? "").trim().slice(0, 50);
    updateNameUser(safeName);
    setEdit(false);
  };

  const navigateToPage = (rawValue) => {
    const digits = String(rawValue ?? "").replace(/\D/gm, "");
    if (!digits) return;
    const page = Number(digits);

    if (!Number.isInteger(page) || page < 1 || page > total) {
      Alert.alert(
        "Pregunta inválida",
        `Solo existen preguntas entre 1 y ${total}`
      );
      return;
    }

    setPageInput("");
    navigation.navigate("Main", { preguntaId: page });
  };

  const handlePageSubmit = () => {
    skipNextEndEditingRef.current = true;
    navigateToPage(pageInput);
  };

  const handlePageEndEditing = (event) => {
    if (skipNextEndEditingRef.current) {
      skipNextEndEditingRef.current = false;
      return;
    }
    navigateToPage(event.nativeEvent.text);
  };

  return (
    <>
      <View style={styles.avatarContainer}>
        <Image
          source={require("../../assets/istockphoto.jpeg")}
          style={styles.avatar}
        />
      </View>
      {edit ? (
        <View style={styles.row}>
          <TextInput
            value={draftName}
            placeholder="Usuario"
            maxLength={50}
            onChangeText={setDraftName}
            onSubmitEditing={saveName}
            style={styles.textInput}
            autoFocus
          />
          <Pressable onPress={saveName}>
            <Feather name="send" size={24} color={theme.colors.black} />
          </Pressable>
        </View>
      ) : (
        <View style={styles.row}>
          <Text>{displayName}</Text>
          <Pressable onPress={startEditing}>
            <Feather name="edit-2" size={24} color={theme.colors.black} />
          </Pressable>
        </View>
      )}

      <View style={styles.row}>
        <StyledText fontSize="subheading" fontWeight="bold">
          Orden Aleatorio
        </StyledText>
        <Switch onValueChange={toggleSwitch} value={isRandomEnabled} />
      </View>

      <View style={styles.row}>
        <StyledText fontSize="subheading" fontWeight="bold" color="blue">
          Ir a pregunta:
        </StyledText>

        <TextInput
          value={pageInput}
          placeholder="No."
          keyboardType="numeric"
          maxLength={3}
          onChangeText={(text) => {
            skipNextEndEditingRef.current = false;
            setPageInput(text);
          }}
          onSubmitEditing={handlePageSubmit}
          onEndEditing={handlePageEndEditing}
          style={styles.pageInput}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  avatarContainer: {
    alignItems: "center",
    marginBottom: 50,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 100,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
  },
  textInput: {
    flex: 1,
    marginRight: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  pageInput: {
    width: 48,
    borderRadius: 100,
    textAlign: "center",
    borderWidth: 1,
    borderColor: theme.colors.black,
  },
});

export default SettingsMain;
