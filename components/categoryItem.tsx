import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  item: {
    id: string;
    title: string;
    color: string;
  };
  onPress:()=>void;
};

const CategoryItem = ({ item ,onPress }: Props) => {
  return (
    <View style={styles.cardWrapper}>
      <Pressable
        android_ripple={{ color: "#ccc" }}
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: item.color },
          pressed && styles.pressed,
        ]}
        onPress={onPress}
      >
        <View style={styles.cardContent}>
          <Text style={styles.title}>{item.title}</Text>
        </View>
      </Pressable>
    </View>
  );
};

export default CategoryItem;

const styles = StyleSheet.create({
  cardWrapper: {
    flex: 1,
    margin: 12,
    borderRadius: 12,
    overflow: "hidden", // ensures ripple stays inside
    elevation: 9, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  pressable: {
    flex: 1,
    minHeight: 120,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  pressed: {
    opacity: 0.8,
  },
  cardContent: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },
});
