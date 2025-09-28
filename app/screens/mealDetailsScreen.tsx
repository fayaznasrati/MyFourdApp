import { useLocalSearchParams } from "expo-router";
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
} from "react-native";

const MealDetailsScreen = () => {
  const { meal } = useLocalSearchParams();

  // Parse the meal because useLocalSearchParams passes query params as strings
  const mealObj = typeof meal === "string" ? JSON.parse(meal) : meal;

  return (
    <ScrollView style={styles.container}>
      {/* Meal Image */}
      <Image source={{ uri: mealObj.imageURL }} style={styles.image} />

      {/* Title */}
      <Text style={styles.title}>{mealObj.title}</Text>

      {/* Details Row */}
      <View style={styles.detailsRow}>
        <Text style={styles.detail}>{mealObj.duration}m</Text>
        <Text style={styles.detail}>{mealObj.affordability.toUpperCase()}</Text>
        <Text style={styles.detail}>{mealObj.complexity.toUpperCase()}</Text>
      </View>

      {/* Ingredients Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ingredients</Text>
        {mealObj.ingredients.map((ingredient: string, index: number) => (
          <Text key={index} style={styles.listItem}>
            • {ingredient}
          </Text>
        ))}
      </View>

      {/* Steps Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Steps</Text>
        {mealObj.steps.map((step: string, index: number) => (
          <Text key={index} style={styles.listItem}>
            {index + 1}. {step}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
};

export default MealDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },
  image: {
    width: "100%",
    height: 250,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 12,
    color: "#222",
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 8,
    paddingHorizontal: 16,
  },
  detail: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
  },
  section: {
    marginVertical: 12,
    marginHorizontal: 16,
    padding: 12,
    backgroundColor: "white",
    borderRadius: 8,
    elevation: 3, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#048065",
  },
  listItem: {
    fontSize: 15,
    marginVertical: 4,
    color: "#333",
  },
});
