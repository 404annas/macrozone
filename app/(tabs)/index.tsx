import HomeHeader from "@/components/common/HomeHeader";
import MacroGrid from "@/components/home/MacroGrid";
import RecentMeals from "@/components/meals/RecentMeals";
import { StatusBar } from "expo-status-bar";
import { ScrollView } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCallback, useState } from "react";
import { getMeals, Meal } from "@/storage/meals";
import { useFocusEffect } from "expo-router";
import CopyButton from "@/components/ui/Buttons/CopyButton";

export default function Index() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
    console.log("Loaded Meals", data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, []),
  );

  const isFocused = useIsFocused();

  return (
    // Top Status bar area ko dark blue karne ke liye SafeArea background dark blue rakha hai
    <SafeAreaView className="flex-1 bg-[#00112d]" edges={["top"]}>
      {isFocused && <StatusBar style="light" />}

      {/* Header static rahega (Scroll nahi hoga) */}
      <HomeHeader meals={meals}/>

      {/* Baqi content scroll hoga aur background gray rahega */}
      <ScrollView
        className="flex-1 bg-[#f6f6f6]"
        showsVerticalScrollIndicator={false}
      >
        <MacroGrid meals={meals}/>
        <CopyButton meals={meals}/>
        <RecentMeals meals={meals} onDelete={loadMeals} />
      </ScrollView>
    </SafeAreaView>
  );
}
