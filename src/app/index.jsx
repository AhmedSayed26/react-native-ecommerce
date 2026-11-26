import { Image } from "expo-image";
import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BackgroundDesign from "./../components/BackgroundDesign";
import CustomButton from "./../components/CustomButton";

export default function Index() {
  return (
    <View className="flex-1 overflow-hidden bg-cream">
      <StatusBar style="dark" />

      <BackgroundDesign />

      <SafeAreaView className="flex-1">
        <View className="w-full items-center justify-center pt-40">
          <Image
            source={require("../../assets/images/onboarding.png")}
            style={{ width: "92%", aspectRatio: 885 / 645 }}
            contentFit="contain"
          />
        </View>

        <View className="mt-2 items-center px-8 pt-8">
          <Text className="text-center text-[28px] font-bold leading-[34px] text-green">
            Your Favorite Products
          </Text>
          <Text className="mt-0.5 text-center text-[28px] font-bold leading-[34px] text-accent">
            Just a Tap Away
          </Text>
          <Text className="mt-4 text-center text-[15px] leading-[24px] text-gray-600">
            Discover top brands, exclusive deals,{"\n"}
            and shop with confidence — anytime,{"\n"}
            anywhere.
          </Text>
        </View>

        <View className="flex-1" />

        <View className="w-full items-center pb-8 pt-4">
          <Link href="/(auth)/LoginScreen/Login" asChild>
            <CustomButton
              title="Get Started"
              variant="primary"
              size="lg"
              className="w-[66%]"
            />
          </Link>
        </View>
      </SafeAreaView>
    </View>
  );
}
