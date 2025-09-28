import { StyleSheet, View, Text, Image, Pressable } from "react-native";

type Props = {
  item: {
    id: string;
    title: string;
    imageURL: string;
    duration: number;
    affordability: string;
    complexity: string;
  };
  onPress?: () => void;
};

const TheMeal = ({ item, onPress }: Props) => {
  return (
    <View style={styles.mealContainer}>
      <Pressable
        android_ripple={{ color: "#ccc" }}
        style={({ pressed }) => pressed && styles.pressed}
        onPress={onPress}
      >
        {/* Meal Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.imageURL }} style={styles.image} />
          <Text style={styles.title}>{item.title}</Text>
        </View>

        {/* Meal Details */}
        <View style={styles.details}>
          <Text style={styles.detailItem}>{item.duration}m</Text>
          <Text style={styles.detailItem}>{item.affordability.toUpperCase()}</Text>
          <Text style={styles.detailItem}>{item.complexity.toUpperCase()}</Text>
        </View>
      </Pressable>
    </View>
  );
};

export default TheMeal;

const styles = StyleSheet.create({
  mealContainer: {
    flex: 1,
    margin: 12,
    borderRadius: 12,
    backgroundColor: "white",
    elevation: 5, // shadow for Android
    shadowColor: "#000", // shadow for iOS
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    overflow: "hidden",
  },
  pressed: {
    opacity: 0.85,
  },
  imageContainer: {
    width: "100%",
    height: 200,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  title: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingVertical: 4,
  },
  details: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 12,
  },
  detailItem: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
});
