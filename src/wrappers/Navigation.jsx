import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Main from "../screens/Main";
import Settings from "../screens/Settings";
import theme from "../theme";

const Stack = createNativeStackNavigator();

const screenOptions = {
  headerStyle: { backgroundColor: theme.colors.background },
  headerTitleAlign: "center",
  headerTitleStyle: { fontWeight: theme.fontWeights.bold, fontSize: 24 },
};

const settingsOptions = {
  presentation: "modal",
  headerTitle: "Configuración",
  headerShown: true,
};

const initialMainParams = { preguntaId: 1 };

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Main" screenOptions={screenOptions}>
        <Stack.Screen
          component={Main}
          name="Main"
          initialParams={initialMainParams}
        />
        <Stack.Screen
          component={Settings}
          name="Settings"
          options={settingsOptions}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;