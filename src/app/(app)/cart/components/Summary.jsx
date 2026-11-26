import { Text, View } from "react-native";
import Toast from "react-native-toast-message";
import CustomButton from "../../../../components/CustomButton";

export default function Summary({ totalCartPrice }) {
  const total = `EGP ${Number(totalCartPrice ?? 0).toLocaleString()}`;

  return (
    <View className="rounded-3xl border border-blob bg-white p-4 mb-18">
      <View className="flex-row items-center justify-between">
        <Text className="text-sm text-muted">Subtotal</Text>
        <Text className="text-sm font-semibold text-green">{total}</Text>
      </View>
      <View className="mt-2 flex-row items-center justify-between">
        <Text className="text-base font-bold text-green">Total</Text>
        <Text className="text-xl font-bold text-cta">{total}</Text>
      </View>
      <View className="mt-4">
        <CustomButton
          title="Checkout"
          onPress={() => {
            Toast.show({
              text1: "Checkout coming soon",
              type: "info",
            });
          }}
          fullWidth
          showIcon={false}
        />
      </View>
    </View>
  );
}
