import { StyleSheet, View, Text, FlatList, Pressable } from "react-native";
import { CATEGORIES, MEALS } from "@/assets/data/dummy-data";
import { router, useLocalSearchParams, useNavigation } from "expo-router";
import TheMeal from "@/components/theMeal";
import { useLayoutEffect } from "react";
import { Ionicons } from "@expo/vector-icons"; // expo install @expo/vector-icons
const MealOverviewScreen = () => {
  const { categoryId } = useLocalSearchParams();
  const navigation = useNavigation();
  const categoryIdStr = Array.isArray(categoryId) ? categoryId[0] : categoryId;

  const displyedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryIds.indexOf(categoryIdStr) >= 0;
  });
  // find the category object
  const selectedCategory = CATEGORIES.find((cat) => cat.id === categoryIdStr);
  // set header dynamically
  // useLayoutEffect(() => {
  //   if (selectedCategory) {
  //     navigation.setOptions({
  //       title: selectedCategory.title, // 👈 category name on header
  //       headerBackTitle: "All Categories", // 👈 comes from previous screen
  //     });
  //   }
  // }, [navigation, selectedCategory]);

  // dynamically set header
  useLayoutEffect(() => {
    if (selectedCategory) {
      navigation.setOptions({
        title: selectedCategory.title,

        // 👇 custom back button
        headerLeft: () => (
          <Pressable
            onPress={() => navigation.goBack()}
            style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 10 }}
          >
            <Ionicons name="arrow-back" size={24} color="#048b79" />
            <Text style={{ marginLeft: 4, fontSize: 16, color: "#048b79" }}>
              All Categories
            </Text>
          </Pressable>
        ),
      });
    }
  }, [navigation, selectedCategory]);

  const displayedMeals = MEALS.filter((mealItem) =>
    mealItem.categoryIds.includes(categoryIdStr)
  );
  const onMealPressHundler = (meal: string) => {
    router.push({
      pathname: "/screens/mealDetailsScreen",
      params: { meal: JSON.stringify(meal) },
    });
  };

  const renderMealItem = ({ item }: { item: any }) => {
    return <TheMeal item={item} onPress={() => onMealPressHundler(item)} />;
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={displyedMeals}
        keyExtractor={(mealItem) => mealItem.id}
        renderItem={renderMealItem}
      />
    </View>
  );
};

export default MealOverviewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
