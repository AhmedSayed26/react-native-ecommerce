import { Image } from "expo-image";
import { router } from "expo-router";
import { Star } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import AddAndRemoveWishList from "./AddAndRemoveWishList";
import AddToCartButton from "./AddToCartButton";

export default function Card({ product }) {
  const salePrice = product.priceAfterDiscount;
  const hasSale = typeof salePrice === "number" && salePrice < product.price;
  const productId = product._id ?? product.id;

  return (
    <>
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
        className="flex-1 overflow-hidden rounded-2xl border border-blob bg-white"
      >
        <View className="relative flex items-center justify-center ">
          <View className="w-full">
            <Image
              source={{ uri: product.imageCover }}
              style={{ width: "100%", height: 128 }}
              contentFit="contain"
            />
          </View>

          {hasSale ? (
            <View className="absolute left-2 top-2 rounded-full bg-[#F5C518] px-2 py-0.5">
              <Text className="text-[10px] font-semibold text-white">Sale</Text>
            </View>
          ) : null}

          <AddAndRemoveWishList productId={productId} />
        </View>

        <View className="gap-1.5 p-3">
          <Text className="text-[10px] font-medium uppercase text-muted">
            {product.category?.name ?? product.brand?.name ?? "FreshCart"}
          </Text>

          <Text
            className="text-sm font-semibold leading-5 text-green"
            numberOfLines={2}
          >
            {product.title}
          </Text>

          <View className="flex-row items-center gap-1">
            <Star size={12} color="#F5C518" fill="#F5C518" strokeWidth={0} />
            <Text className="text-xs font-medium text-green">
              {product.ratingsAverage ?? 0}
            </Text>
            <Text className="text-xs text-muted">
              ({product.ratingsQuantity ?? 0})
            </Text>
          </View>

          <View className="mt-1 flex-row items-center justify-between">
            <View>
              <Text className="text-base font-bold text-light-green">
                EGP {hasSale ? salePrice : product.price}
              </Text>
              {hasSale ? (
                <Text className="text-xs text-muted line-through">
                  EGP {product.price}
                </Text>
              ) : null}
            </View>

            <AddToCartButton productId={productId} />
            {/* <Pressable onPress={() => router.push("(app)/wihsList/WishList")}>
              <Heart size={16} color="#1FA85A" strokeWidth={2.2} />
            </Pressable> */}
          </View>
        </View>
      </Pressable>
    </>
  );
}
