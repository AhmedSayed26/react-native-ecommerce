import { ShoppingCart } from "lucide-react-native";
import { Pressable } from "react-native";
import { useDispatch } from "react-redux";
import { AddToCart } from "../feature/cart/cartSlice";
export default function AddToCartButton({ productId }) {
  const dispatch = useDispatch();
  const handleAddToCart = (event) => {
    event.stopPropagation();
    dispatch(AddToCart(productId));
  };

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Add to cart"
        onPress={handleAddToCart}
        className="h-9 w-9 items-center justify-center rounded-full bg-white active:opacity-90"
      >
        <ShoppingCart size={18} color="#1FA85A" strokeWidth={2.4} />
      </Pressable>
    </>
  );
}
