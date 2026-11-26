import { Star } from "lucide-react-native";
import { Text, View } from "react-native";

export default function Info({ product }) {
  const inStock = (product.quantity ?? 0) > 0;
  const salePrice = product.priceAfterDiscount;
  const onSale = typeof salePrice === "number" && salePrice < product.price;

  return (
    <View className="mt-4 rounded-3xl bg-white p-4">
      <View className="flex-row items-center justify-between">
        <Text className="text-[11px] font-semibold uppercase text-light-green">
          {product.brand?.name ?? "FreshCart"}
        </Text>
        <View className={`rounded-full px-2.5 py-1 ${inStock ? "bg-blob" : "bg-red-50"}`}>
          <Text className={`text-[11px] font-semibold ${inStock ? "text-light-green" : "text-red-500"}`}>
            {inStock ? `${product.quantity} in stock` : "Out of stock"}
          </Text>
        </View>
      </View>

      <Text className="mt-2 text-xl font-bold text-green">{product.title}</Text>

      <View className="mt-3 flex-row items-center gap-2">
        <Star size={16} color="#F5C518" fill="#F5C518" />
        <Text className="text-sm font-semibold text-green">{product.ratingsAverage ?? 0}</Text>
        <Text className="text-sm text-muted">({product.ratingsQuantity ?? 0} reviews)</Text>
      </View>

      <View className="mt-4 flex-row items-end justify-between">
        <View>
          <Text className="text-2xl font-bold text-cta">
            EGP {onSale ? salePrice : product.price}
          </Text>
          {onSale ? (
            <Text className="text-sm text-muted line-through">EGP {product.price}</Text>
          ) : null}
        </View>
        <Text className="text-xs font-medium text-muted">{product.sold ?? 0} sold</Text>
      </View>
    </View>
  );
}
