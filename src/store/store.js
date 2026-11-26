import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "../feature/cart/cartSlice";
import wishlistReducer from "../feature/wishList/wishListSlice";

export const store = configureStore({
  reducer: {
    wishList: wishlistReducer,
    cart: CartReducer,
  },
});
