import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Toast from "react-native-toast-message";
import CartServices from "../../services/cart/cart";

export const initialState = {
  cart: { products: [], totalCartPrice: 0 },
  isLoading: false,
};

function cartFromPayload(payload) {
  return payload?.data ?? { products: [], totalCartPrice: 0 };
}

export const GetUserCart = createAsyncThunk(
  "cart/get",
  async (_, { rejectWithValue }) => {
    try {
      const response = await CartServices.GetUserCart();
      console.log("get user cart");
      return response;
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Something went wrong, please try again",
      });
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const AddToCart = createAsyncThunk(
  "cart/add",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await CartServices.AddProductToCart(productId);
      Toast.show({ type: "success", text1: "Added to Cart successfully" });
      return response;
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Something went wrong, please try again",
      });
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const UpdateCartCount = createAsyncThunk(
  "cart/updateCount",
  async ({ productId, count }, { rejectWithValue }) => {
    try {
      const response = await CartServices.UpdateCartCount(productId, count);
      Toast.show({
        type: "success",
        text1: "updated cart",
      });
      return response;
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Something went wrong, please try again",
      });
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const RemoveSpecificCartItem = createAsyncThunk(
  "cart/removeItem",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await CartServices.RemoveSpecificCartItem(productId);
      Toast.show({
        type: "success",
        text1: "Removed from cart",
      });
      return response;
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Something went wrong, please try again",
      });
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const ClearUserCart = createAsyncThunk(
  "cart/clear",
  async (_, { rejectWithValue }) => {
    try {
      const response = await CartServices.ClearUserCart();
      Toast.show({
        type: "success",
        text1: "Clear Cart successfully",
      });
      return response;
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Something went wrong, please try again",
      });
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const CartSlice = createSlice({
  name: "CartSlice",
  initialState,
  reducers: {
    clearCart: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(AddToCart.fulfilled, (state, action) => {
        // state.cart = cartFromPayload(action.payload);
      })
      .addCase(GetUserCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(GetUserCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cart = cartFromPayload(action.payload);
      })
      .addCase(GetUserCart.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(UpdateCartCount.fulfilled, (state, action) => {
        state.cart = cartFromPayload(action.payload);
      })
      .addCase(RemoveSpecificCartItem.fulfilled, (state, action) => {
        state.cart = cartFromPayload(action.payload);
      })
      .addCase(ClearUserCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(ClearUserCart.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(ClearUserCart.fulfilled, (state) => {
        state.isLoading = false;
        state.cart = initialState.cart;
      });
  },
});

export const { clearCart } = CartSlice.actions;
export default CartSlice.reducer;
