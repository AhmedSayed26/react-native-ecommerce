import { Image } from "expo-image";
import { Text, View } from "react-native";

function Chip({ image, label, caption }) {
  if (!label) return null;

  return (
    <View className="min-w-[48%] flex-1 flex-row items-center gap-3 rounded-2xl border border-blob bg-cream px-3 py-3">
      {image ? (
        <Image source={{ uri: image }} style={{ width: 36, height: 36, borderRadius: 10 }} contentFit="contain" />
      ) : (
        <View className="h-9 w-9 rounded-xl bg-blob" />
      )}
      <View className="flex-1">
        <Text className="text-[10px] font-medium uppercase text-muted">{caption}</Text>
        <Text className="text-sm font-semibold text-green" numberOfLines={1}>
          {label}
        </Text>
      </View>
    </View>
  );
}

export default function Meta({ product }) {
  const subcategory = product.subcategory?.[0]?.name;

  return (
    <View className="mt-4 gap-3">
      <View className="flex-row gap-3">
        <Chip image={product.brand?.image} label={product.brand?.name} caption="Brand" />
        <Chip image={product.category?.image} label={product.category?.name} caption="Category" />
      </View>
      {subcategory ? (
        <View className="self-start rounded-full bg-blob px-3 py-1.5">
          <Text className="text-xs font-medium text-light-green">{subcategory}</Text>
        </View>
      ) : null}
    </View>
  );
}
