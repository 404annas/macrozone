import { StatusBar } from "expo-status-bar";
import { Text, ScrollView, View, Pressable } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCallback, useState } from "react";
import { clearAllMeals, getMeals, Meal } from "@/storage/meals";
import { useFocusEffect } from "expo-router";
import MealItem from "@/components/meals/MealItem";
import { Ionicons } from "@expo/vector-icons";

export default function MealsScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
  };

  const handleClearAll = async () => {
    await clearAllMeals();
    loadMeals();
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, []),
  );

  const isFocused = useIsFocused();

  return (
    <SafeAreaView className="flex-1 bg-[#00112d]" edges={["top"]}>
      {isFocused && <StatusBar style="light" />}

      {/* Fixed Header: SafeAreaView ke andar hone ki wajah se ab hume pt-14 manual padding nahi chahiye */}
      <View className="bg-[#00112d] px-6 pt-6 pb-4 flex flex-row items-center justify-between">
        <Text className="text-2xl font-bold text-white">All Meals</Text>
        <Pressable onPress={handleClearAll} className="">
          <Text className="text-white">Clear All Meals <Ionicons name="trash-bin" size={14} color={"red"}/></Text>
        </Pressable>
      </View>

      {/* Scrollable list content */}
      <ScrollView
        className="flex-1 bg-[#f6f6f6] pt-6 px-3"
        showsVerticalScrollIndicator={false}
      >
        {meals.length === 0 ? (
          <Text className="text-[#a0a0b0] text-center py-6 text-base font-medium">
            No meals logged yet.
          </Text>
        ) : (
          meals.map((meal) => (
            <MealItem
              key={meal.id}
              id={meal.id}
              name={meal.name}
              calories={meal.calories}
              protein={meal.protein}
              carbs={meal.carbs}
              fat={meal.fat}
              onDelete={loadMeals}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
