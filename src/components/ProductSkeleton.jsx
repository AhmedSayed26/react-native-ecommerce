import { View } from "react-native";

export default function ProductSkeleton() {
  return (
    <View className="flex rounded-xl bg-white p-3 shadow-sm">
      {/* Product Image Skeleton */}
      <View className="h-36 w-full animate-pulse rounded-lg bg-gray-200" />

      {/* Product Title */}
      <View className="mt-3 h-4 w-3/4 rounded-md bg-gray-200" />

      {/* Product Description */}
      <View className="mt-2 h-3 w-full rounded-md bg-gray-200" />
      <View className="mt-2 h-3 w-2/3 rounded-md bg-gray-200" />

      {/* Price */}
      <View className="mt-4 h-5 w-1/3 rounded-md bg-gray-200" />

      {/* Button */}
      <View className="mt-3 h-9 w-full rounded-lg bg-gray-200" />
    </View>
  );
}
