import { Image } from "expo-image";
import { Text, View } from "react-native";

export default function Welcome({ title, subtitle, description }) {
  return (
    <View className="flex items-center ">
      {/* Image */}
      <View className="">
        <Image
          source={require("../../assets/images/onboarding.png")}
          style={{ width: "92%", aspectRatio: 885 / 645 }}
          contentFit="contain"
        />
      </View>

      {/* Text Welcome and description */}
      <View className="pr-2 ">
        <Text className="text-center text-3xl font-bold text-green">
          {title}
        </Text>
        <Text className="text-center  mt-0.5  text-3xl font-bold text-accent">
          {subtitle}
        </Text>
        {/* Description */}
        <Text className="text-center  mt-1 text-md font-normal text-gray-600">
          {description}
        </Text>
      </View>
    </View>
  );
}
