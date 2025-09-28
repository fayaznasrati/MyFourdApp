import { FlatList, View, StyleSheet } from "react-native";
import CategoryItem from "@/components/categoryItem";
import { CATEGORIES } from "../../assets/data/dummy-data";
import { router } from "expo-router";

const CategoriesScreen = () => {
  const renderCategoryItem = ({ item }: { item: any }) => (
    <CategoryItem item={item} onPress={()=>pressHandler(item.id)} />
  );

  const pressHandler = (categoryId: string) => {
    router.push({
      pathname: "/screens/mealOverviewScreen",
      params: { categoryId,  title: "All Categories"},
    });
    console.log(categoryId)
  };


  return (
    <View style={styles.container}>
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoryItem}
        numColumns={2} // two items per row
      />
    </View>
  );
};

export default CategoriesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
