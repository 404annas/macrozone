import { Text, View } from "react-native";
import ShareButton from "../ui/Buttons/ShareButton";
import { Meal } from "@/storage/meals";

type MealsProps = {
  meals: Meal[];
};

const HomeHeader = ({ meals }: MealsProps) => {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <View className="bg-[#00112d] px-6 pt-4 pb-4 flex flex-row items-center justify-between">
      <View>
        <Text className="text-2xl font-bold text-white">MacroZone</Text>
        <Text className="font-sm text-white mt-1">{currentDate}</Text>
      </View>
      <View>
        <ShareButton meals={meals} />
      </View>
    </View>
  );
};

export default HomeHeader;
