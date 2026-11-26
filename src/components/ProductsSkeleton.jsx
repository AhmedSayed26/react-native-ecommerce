import { View } from "react-native";
import ProductSkeleton from "./ProductSkeleton";

export default function ProductsSkeleton() {
  return (
    <View className="flex-row flex-wrap gap-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <View key={index} className="w-[48%]">
          <ProductSkeleton />
        </View>
      ))}
    </View>
  );
}
