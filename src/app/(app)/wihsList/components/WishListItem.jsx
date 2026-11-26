import { Image } from "expo-image";
import { router } from "expo-router";
import { ShoppingCart, Star, Trash2 } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import { AddToCart } from "../../../../feature/cart/cartSlice";
import { DeleteFromWishList } from "../../../../feature/wishList/wishListSlice";

export default function WishListItem({ item }) {
  const dispatch = useDispatch();
  const productId = item._id ?? item.id;
  const salePrice = item.priceAfterDiscount;
  const hasSale =
    typeof salePrice === "number" && salePrice > 0 && salePrice < item.price;

  return (
    <View className="mb-3 overflow-hidden rounded-2xl border border-blob bg-white p-3">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${item.title}`}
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
            source={{ uri: item.imageCover }}
            style={{ width: "100%", height: "100%" }}
            contentFit="contain"
          />
        </View>

        <View className="ml-3 flex-1 justify-between">
          <View>
            <Text className="text-[10px] font-medium uppercase text-muted">
              {item.category?.name ?? item.brand?.name ?? "FreshCart"}
            </Text>
            <Text
              className="mt-0.5 text-sm font-semibold leading-5 text-green"
              numberOfLines={2}
            >
              {item.title}
            </Text>
          </View>

          <View className="mt-2">
            <Text className="text-base font-bold text-light-green">
              EGP{" "}
              {Number(hasSale ? salePrice : (item.price ?? 0)).toLocaleString()}
            </Text>
            {hasSale ? (
              <Text className="text-xs text-muted line-through">
                EGP {Number(item.price).toLocaleString()}
              </Text>
            ) : null}
            <View className="mt-0.5 flex-row items-center gap-1">
              <Star size={12} color="#F5C518" fill="#F5C518" strokeWidth={0} />
              <Text className="text-xs font-medium text-green">
                {item.ratingsAverage ?? 0}
              </Text>
            </View>
          </View>
        </View>
      </Pressable>

      <View className="mt-3 flex-row items-center justify-between">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add to cart"
          onPress={() => dispatch(AddToCart(productId))}
          className="h-10 flex-row items-center gap-2 rounded-full bg-cream px-3"
        >
          <ShoppingCart size={16} color="#1FA85A" strokeWidth={2.2} />
          <Text className="text-xs font-semibold text-green">Add to cart</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Remove from wishlist"
          onPress={() => dispatch(DeleteFromWishList(productId))}
          className="h-10 w-10 items-center justify-center rounded-full bg-cream"
        >
          <Trash2 size={16} color="#EF4444" />
        </Pressable>
      </View>
    </View>
  );
}
