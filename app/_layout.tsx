import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { categoryId } = useLocalSearchParams();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
        <Stack.Screen
          name="screens/categoriesScreen"
          options={{
           
            title: "All Categories",
            headerStyle: {
              backgroundColor: "#fcfcfc",
            },
            headerTitleStyle: {
              fontSize: 24,
              fontWeight: "bold",
              color: "#048b79",
            },
            headerTitleAlign: "center",
            headerTintColor: "#048b79", // back button color
          }}
        />
        <Stack.Screen
          name="screens/mealOverviewScreen"
          options={{
   
            // title: `Meals Overview ${categoryId}`,
            headerStyle: {
              backgroundColor: "#fcfcfc",
            },
            headerTitleStyle: {
              fontSize: 24,
              fontWeight: "bold",
              color: "#048b79",
            },
            headerTitleAlign: "center",
            headerTintColor: "#048b79", // back button color
             // 👇 this enables showing the previous screen's title
             headerBackTitle: "Categories", // will show next to back arrow
          }}
        />
        <Stack.Screen
          name="screens/mealDetailsScreen"
          options={{
            title: "Meal Details ",
            headerStyle: {
              backgroundColor: "#fcfcfc",
            },
            headerTitleStyle: {
              fontSize: 24,
              fontWeight: "bold",
              color: "#048b79",
            },
            headerTitleAlign: "center",
            headerTintColor: "#048b79", // back button color
          }}
        />
        
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
