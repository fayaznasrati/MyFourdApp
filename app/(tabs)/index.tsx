import { StyleSheet, View, Text, Pressable } from "react-native";
import { router } from "expo-router";
import CustomButton from "@/components/ui/CustomButton";

export default function HomeScreen() {
  return (
    <View style={styles.rootContainer}>
      <Text > this is Home screen</Text>
      <CustomButton
        title="Categories"
        color="#048065"
        onPress={() => router.push("/screens/categoriesScreen")}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
});
