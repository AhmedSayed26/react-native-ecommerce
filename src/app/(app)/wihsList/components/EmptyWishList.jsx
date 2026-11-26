import { router } from "expo-router";
import { Heart } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

export default function EmptyWishList() {
  return (
    <View className="flex items-center justify-center px-8">
      <View className="h-20 w-20 items-center justify-center rounded-full bg-blob">
        <Pressable onPress={() => router.replace("/home")}>
          <Heart size={36} color="#1FA85A" strokeWidth={2} />
        </Pressable>
      </View>
      <View>
        <Text className="mt-4 text-center text-xl font-bold text-green">
          Your wishlist is empty
        </Text>
        <Text className="mt-2 text-center text-sm text-muted">
          Save products you love and they will show up here.
        </Text>
      </View>
    </View>
  );
}
