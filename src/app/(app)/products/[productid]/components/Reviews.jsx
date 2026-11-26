import { Star } from "lucide-react-native";
import { Text, View } from "react-native";

export default function Reviews({ reviews = [] }) {
  return (
    <View className="mt-4 rounded-3xl bg-white p-4">
      <Text className="text-base font-bold text-green">Customer reviews</Text>

      {reviews.length === 0 ? (
        <Text className="mt-3 text-sm text-muted">No reviews yet.</Text>
      ) : (
        <View className="mt-3 gap-3">
          {reviews.slice(0, 5).map((item) => (
            <View
              key={item._id}
              className="rounded-2xl border border-blob bg-cream p-3"
            >
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-semibold text-green">
                  {item.user?.name ?? "Customer"}
                </Text>
                <View className="flex-row items-center gap-1">
                  <Star size={12} color="#F5C518" fill="#F5C518" />
                  <Text className="text-xs text-green">{item.rating}</Text>
                </View>
              </View>
              {item.review ? (
                <Text className="mt-2 text-sm leading-5 text-muted">
                  {item.review}
                </Text>
              ) : null}
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
