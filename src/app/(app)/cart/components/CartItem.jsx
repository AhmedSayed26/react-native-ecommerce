import { Image } from "expo-image";
import { router } from "expo-router";
import { Star, Trash2 } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import Footer from "../../../../components/Footer";
import { RemoveSpecificCartItem } from "../../../../feature/cart/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const product = item.product ?? {};
  const productId = product._id ?? product.id;
  const lineTotal = (item.count ?? 0) * (item.price ?? 0);

  return (
    <View className="mb-3 overflow-hidden rounded-2xl border border-blob bg-white p-3">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${product.title}`}
        disabled={!productId}
        onPress={() =>
          router.push({
            pathname: "/products/[productid]",
            params: { productid: String(productId) },
          })
        }
        className="flex-row"
      >
        <View className="h-24 w-24 items-center justify-center overflow-hidden rounded-xl">
          <Image
            source={{ uri: product.imageCover }}
            style={{ width: "100%", height: "100%" }}
            contentFit="contain"
          />
        </View>

        <View className="ml-3 flex-1 justify-between">
          <View>
            <Text className="text-[10px] font-medium uppercase text-muted">
              {product.category?.name ?? product.brand?.name ?? "FreshCart"}
            </Text>
            <Text
              className="mt-0.5 text-sm font-semibold leading-5 text-green"
              numberOfLines={2}
            >
              {product.title}
            </Text>
          </View>

          <View className="mt-2 flex-row items-center justify-between">
            <View>
              <Text className="text-base font-bold text-light-green">
                EGP {Number(item.price ?? 0).toLocaleString()}
              </Text>
              <View className="mt-0.5 flex-row items-center gap-1">
                <Star size={12} color="#F5C518" fill="#F5C518" strokeWidth={0} />
                <Text className="text-xs font-medium text-green">
                  {product.ratingsAverage ?? 0}
                </Text>
              </View>
            </View>

            <Text className="text-xs font-medium text-muted">
              EGP {Number(lineTotal).toLocaleString()}
            </Text>
          </View>
        </View>
      </Pressable>

      <View className="mt-3 flex-row items-center justify-between">
        <Footer productId={productId} count={item.count} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Remove from cart"
          onPress={() => dispatch(RemoveSpecificCartItem(productId))}
          className="h-10 w-10 items-center justify-center rounded-full bg-cream"
        >
          <Trash2 size={16} color="#EF4444" />
        </Pressable>
      </View>
    </View>
  );
}
