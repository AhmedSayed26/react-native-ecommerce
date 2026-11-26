import { StatusBar } from "expo-status-bar";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../contexts/Auth.Context";
import HomeCategories from "./HomeCategories";
import HomeRenderCard from "./HomeRenderCard";
import HomeSearch from "./HomeSearch";
import HomeSwipper from "./HomeSwipper";
import LogoAndUserName from "./LogoAndUserName";

export default function Home() {
  const { user } = useAuth();

  return (
    <View className="flex-1">
      <StatusBar style="dark" />
      <SafeAreaView className="flex-1 px-4">
        <ScrollView>
          <LogoAndUserName user={user} />
          <View className="mt-4 w-full">
            <HomeSearch />
          </View>
          <View className="mt-4 w-full">
            <HomeSwipper />
          </View>
          <View className="mt-4 w-full">
            <HomeCategories />
          </View>
          <View className="mt-2 w-full flex-1">
            <HomeRenderCard />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
