import { addMeal } from "@/storage/meals";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  Text,
  TextInput,
  View,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Haptics from 'expo-haptics';

export default function AddMealScreen() {
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");

  const handleAddMeal = async () => {
    // .trim() lagane se space enter karne par bhi error alert hi aayega

    if (!name.trim() || !calories.trim()) {
      Alert.alert("Error", "Please enter a meal name and calories.");
      return;
    }

    await addMeal({
      name: name.trim(),
      calories: Number(calories),
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fat: Number(fat) || 0,
    });

    setName("");
    setCalories("");
    setProtein("");
    setCarbs("");
    setFat("");

    Alert.alert("Success", "Meal added successfully!");
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.push("/");
  };

  return (
    // Light Gray SafeAreaView (No isFocused required here if default is dark in _layout)
    <SafeAreaView className="flex-1 bg-[#f6f6f6]" edges={["top"]}>
      {/* ScrollView taaki keyboard khulne par form scroll ho sake */}
      <ScrollView className="flex-1 p-5" showsVerticalScrollIndicator={false}>
        {/* Page Title */}
        <Text className="text-3xl font-bold text-[#00112d] mb-6">Add Meal</Text>

        {/* Form Fields */}
        <View className="space-y-4">
          {/* Meal Name Input */}
          <View>
            <Text className="text-sm font-semibold text-slate-500 mb-1.5 ml-1">
              Meal Name
            </Text>
            <TextInput
              className="bg-white text-slate-900 p-4 rounded-xl text-base border border-slate-200"
              placeholder="e.g. Grilled Chicken & Rice"
              placeholderTextColor="#94a3b8"
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Calories Input */}
          <View className="mt-4">
            <Text className="text-sm font-semibold text-slate-500 mb-1.5 ml-1">
              Calories (kcal)
            </Text>
            <TextInput
              className="bg-white text-slate-900 p-4 rounded-xl text-base border border-slate-200"
              placeholder="e.g. 540"
              placeholderTextColor="#94a3b8"
              keyboardType="numeric"
              value={calories}
              onChangeText={setCalories}
            />
          </View>

          {/* Macros Row */}
          <View className="mt-4">
            <Text className="text-sm font-semibold text-slate-500 mb-1.5 ml-1">
              Macros (grams)
            </Text>
            <View className="flex-row gap-3">
              <View className="flex-1">
                <TextInput
                  className="bg-white text-slate-900 p-4 rounded-xl text-base text-center border border-slate-200"
                  placeholder="Protein"
                  placeholderTextColor="#94a3b8"
                  keyboardType="numeric"
                  value={protein}
                  onChangeText={setProtein}
                />
              </View>
              <View className="flex-1">
                <TextInput
                  className="bg-white text-slate-900 p-4 rounded-xl text-base text-center border border-slate-200"
                  placeholder="Carbs"
                  placeholderTextColor="#94a3b8"
                  keyboardType="numeric"
                  value={carbs}
                  onChangeText={setCarbs}
                />
              </View>
              <View className="flex-1">
                <TextInput
                  className="bg-white text-slate-900 p-4 rounded-xl text-base text-center border border-slate-200"
                  placeholder="Fat"
                  placeholderTextColor="#94a3b8"
                  keyboardType="numeric"
                  value={fat}
                  onChangeText={setFat}
                />
              </View>
            </View>
          </View>
        </View>

        {/* Add Meal Button */}
        <Pressable
          className="bg-[#00112d] p-4 rounded-xl items-center mt-8 active:opacity-90 shadow-md shadow-slate-300 mb-10"
          onPress={handleAddMeal}
        >
          <Text className="text-white text-lg font-bold">Add Meal</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
