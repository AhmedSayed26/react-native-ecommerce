import { ShoppingCart } from "lucide-react-native";
import { Text, View } from "react-native";

export default function Login() {
  return (
    <View className="flex flex-row items-center gap-2">
      <ShoppingCart style={{ color: "#1C8850" }} />
      <Text className="text-xl font-bold text-light-green">Fresh Cart</Text>
    </View>
  );
}
