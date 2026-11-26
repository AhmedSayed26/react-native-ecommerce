import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft } from "lucide-react-native";
import { useEffect } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { GetAllWishList } from "../../../feature/wishList/wishListSlice";
import EmptyWishList from "./components/EmptyWishList";
import WishListItem from "./components/WishListItem";
import WishListSkeleton from "./components/WishListSkeleton";

export default function WishList() {
  const dispatch = useDispatch();
  const { wishlist, isLoading } = useSelector((state) => state.wishList);

  const products = Array.isArray(wishlist) ? wishlist : [];
  const itemCount = products.length;

  useEffect(() => {
    dispatch(GetAllWishList());
  }, [dispatch]);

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
            <Text className="text-lg font-bold text-green">My Wishlist</Text>
            {!isLoading && itemCount > 0 ? (
              <Text className="text-xs text-muted">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </Text>
            ) : null}
          </View>

          <View className="h-10 w-10" />
        </View>

        {isLoading && products.length === 0 ? (
          <WishListSkeleton />
        ) : products.length === 0 ? (
          <EmptyWishList />
        ) : (
          <FlatList
            data={products}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => <WishListItem item={item} />}
            showsVerticalScrollIndicator={false}
            contentContainerClassName="pb-40"
          />
        )}
      </SafeAreaView>
    </View>
  );
}
