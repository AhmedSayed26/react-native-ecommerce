import { Minus, Plus, ShoppingCart } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import { AddToCart, UpdateCartCount } from "../feature/cart/cartSlice";

export default function Footer({
  productId,
  count = 1,
  maxQuantity = 99,
  showAddToCart = false,
  disabled = false,
}) {
  const dispatch = useDispatch();
  const atMin = count <= 1;
  const atMax = count >= maxQuantity;

  return (
    <View
      className={`flex-row items-center gap-3 ${
        showAddToCart ? " px-4 py-3" : ""
      }`}
    >
      {!showAddToCart ? (
        <View className="h-12 flex-row items-center rounded-full border border-blob  px-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Decrease quantity"
            disabled={disabled || atMin}
            onPress={() =>
              dispatch(UpdateCartCount({ productId, count: count - 1 }))
            }
            className="h-9 w-9 items-center justify-center rounded-full bg-white"
          >
            <Minus
              size={16}
              color={disabled || atMin ? "#9CA3AF" : "#0F3B30"}
            />
          </Pressable>
          <Text className="min-w-8 text-center font-bold text-green">
            {count}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Increase quantity"
            disabled={disabled || atMax}
            onPress={() =>
              dispatch(UpdateCartCount({ productId, count: count + 1 }))
            }
            className="h-9 w-9 items-center justify-center rounded-full bg-white"
          >
            <Plus size={16} color={disabled || atMax ? "#9CA3AF" : "#0F3B30"} />
          </Pressable>
        </View>
      ) : null}

      {showAddToCart ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add to cart"
          disabled={disabled}
          onPress={() => dispatch(AddToCart(productId))}
          className={`h-12 flex-1 flex-row items-center justify-center gap-2 rounded-full bg-cta ${disabled ? "opacity-50" : ""}`}
        >
          <ShoppingCart size={18} color="#FFFFFF" />
          <Text className="font-semibold text-white">Add to cart</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
