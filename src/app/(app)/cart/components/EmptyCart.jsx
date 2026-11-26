import { router } from "expo-router";
import { ShoppingCartPlus } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

export default function EmptyCart() {
  return (
    <View className="flex  items-center justify-center px-8">
      <View className="h-20 w-20 items-center justify-center rounded-full bg-blob">
        <Pressable onPress={() => router.replace("/home")}>
          <ShoppingCartPlus size={36} color="#1FA85A" strokeWidth={2} />
        </Pressable>
      </View>
      <View className="">
        <Text className="mt-4 text-xl font-bold text-center text-green">
          Your cart is empty
        </Text>
        <Text className="mt-2 text-center text-sm text-muted">
          Add products they will show up here.
        </Text>
        {/* <View className="mt-6 w-full">
        <CustomButton
          title="Start shopping"
          onPress={() => router.replace("/home")}
          fullWidth
        />
      </View> */}
      </View>
    </View>
  );
}
