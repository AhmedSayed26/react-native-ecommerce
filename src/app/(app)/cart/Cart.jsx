import { router, useFocusEffect } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft } from "lucide-react-native";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { ClearUserCart, GetUserCart } from "../../../feature/cart/cartSlice";
import CartItem from "./components/CartItem";
import CartSkeleton from "./components/CartSkeleton";
import EmptyCart from "./components/EmptyCart";
import Summary from "./components/Summary";

export default function Cart() {
  const dispatch = useDispatch();
  const { cart, isLoading } = useSelector((state) => state.cart);
  console.log("cart", cart);

  const products = Array.isArray(cart?.products) ? cart.products : [];
  const totalCartPrice = cart?.totalCartPrice ?? 0;
  const itemCount = products.length;

  useFocusEffect(
    useCallback(() => {
      console.log("Cart Screen Focused");

      dispatch(GetUserCart());
    }, [dispatch]),
  );

  return (
    <View className="flex-1 w-full">
      <StatusBar style="dark" />
      <SafeAreaView className="flex-1">
        <View className="mb-4 flex-row items-center justify-between">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            className="h-10 w-10 items-center justify-center rounded-full bg-white"
          >
            <ChevronLeft size={22} color="#0F3B30" />
          </Pressable>

          <View className="items-center">
            <Text className="text-lg font-bold text-green">My Cart</Text>
            {!isLoading && itemCount > 0 ? (
              <Text className="text-xs text-muted">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </Text>
            ) : null}
          </View>

          {itemCount > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear cart"
              onPress={() => dispatch(ClearUserCart())}
              className="h-10 items-center justify-center rounded-full bg-white px-2"
            >
              <Text className="text-xs font-semibold text-cta">Clear</Text>
            </Pressable>
          ) : (
            <View className="h-10 w-10" />
          )}
        </View>

        {isLoading && products.length === 0 ? (
          <CartSkeleton />
        ) : products.length === 0 ? (
          <EmptyCart />
        ) : (
          <FlatList
            data={products}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => <CartItem item={item} />}
            ListFooterComponent={<Summary totalCartPrice={totalCartPrice} />}
            showsVerticalScrollIndicator={false}
            contentContainerClassName="pb-25"
          />
        )}
      </SafeAreaView>
    </View>
  );
}
