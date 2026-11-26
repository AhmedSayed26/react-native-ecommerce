import { View } from "react-native";

export default function WishListSkeleton() {
  return (
    <View className="flex px-1">
      {Array.from({ length: 4 }).map((_, index) => (
        <View
          key={index}
          className="mb-5 flex-row rounded-2xl border border-blob bg-white p-3"
        >
          <View className="h-24 w-24 rounded-xl bg-gray-200" />
          <View className="ml-3 flex-1">
            <View className="h-3 w-20 rounded bg-gray-200" />
            <View className="mt-2 h-4 w-full rounded bg-gray-200" />
            <View className="mt-1 h-4 w-2/3 rounded bg-gray-200" />
            <View className="mt-4 h-5 w-24 rounded bg-gray-200" />
          </View>
        </View>
      ))}
    </View>
  );
}
