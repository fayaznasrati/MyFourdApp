import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

type Props = {
  title: string;
  onPress: () => void;
  color?: string;
};

const CustomButton = ({ title, onPress, color = "#4CAF50" }: Props) => {
  return (
    <View style={styles.cardWrapper}>
      <Pressable
        android_ripple={{ color: "#ddd" }}
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: color },
          pressed && styles.pressed, // pressed state
        ]}
        onPress={onPress}
      >
        <View style={styles.cardContent}>
          <Text style={styles.title}>{title}</Text>
        </View>
      </Pressable>
    </View>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  cardWrapper: {
    marginVertical: 10,
    borderRadius: 12,
    overflow: "hidden", // keeps ripple inside
    elevation: 5, // shadow on Android
    shadowColor: "#000", // shadow on iOS
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
  pressable: {
    borderRadius: 12,
    minHeight: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  pressed: {
    opacity: 0.85, // subtle feedback
  },
  cardContent: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
    textAlign: "center",
  },
});
