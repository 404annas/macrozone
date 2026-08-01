import { Text, View } from "react-native";
import MealItem from "./MealItem";
import { Meal } from "@/storage/meals";

type RecentMealsProps = {
  meals: Meal[];
  onDelete: () => void;
};

export default function RecentMeals({ meals, onDelete }: RecentMealsProps) {
  return (
    <View className="mt-6 p-3">
      <Text className="text-2xl pb-2 font-bold">Recent Meals</Text>
      {/* <MealItem
        name="Chicken & Rice"
        calories={540}
        protein={45}
        carbs={50}
        fat={12}
      />
      <MealItem
        name="Protein Shake"
        calories={280}
        protein={30}
        carbs={20}
        fat={8}
      />
      <MealItem
        name="Salmon Salad"
        calories={430}
        protein={35}
        carbs={10}
        fat={25}
      /> */}
      {meals.length === 0 ? (
        <Text className="text-[#a0a0b0] text-center py-6 text-base font-medium">
          No meals logged yet.
        </Text>
      ) : (
        meals
          .slice(0, 5)
          .map((meal) => (
            <MealItem
              key={meal.id}
              id={meal.id}
              name={meal.name}
              calories={meal.calories}
              protein={meal.protein}
              carbs={meal.carbs}
              fat={meal.fat}
              onDelete={onDelete}
            />
          ))
      )}
    </View>
  );
}
