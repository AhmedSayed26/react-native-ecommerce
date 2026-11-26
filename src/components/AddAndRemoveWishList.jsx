import { Heart } from "lucide-react-native";
import { Pressable } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  AddToWishList,
  DeleteFromWishList,
} from "../feature/wishList/wishListSlice";

export default function AddAndRemoveWishList({ productId }) {
  const dispatch = useDispatch();
  const isWishlist = useSelector((state) =>
    state.wishList.wishlist.some((item) => item._id === productId),
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        isWishlist ? "Remove from wishlist" : "Add to wishlist"
      }
      onPress={() =>
        dispatch(
          isWishlist ? DeleteFromWishList(productId) : AddToWishList(productId),
        )
      }
      className="absolute right-2 top-2 h-8 w-8 items-center justify-center rounded-full bg-white"
    >
      <Heart
        size={16}
        color={isWishlist ? "#EF4444" : "#1FA85A"}
        fill={isWishlist ? "#EF4444" : "transparent"}
        strokeWidth={2.2}
      />
    </Pressable>
  );
}
