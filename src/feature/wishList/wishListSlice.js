import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Toast from "react-native-toast-message";
import WishlistServices from "../../services/wishlist/wishlist";

export const initialState = {
  wishlist: [],
  isLoading: false,
};

export const GetAllWishList = createAsyncThunk(
  "wishlist/getAll",
  async (_, { rejectWithValue }) => {
    try {
      return await WishlistServices.GetAllWishList();
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const AddToWishList = createAsyncThunk(
  "wishlist/add",
  async (productId, { dispatch, rejectWithValue }) => {
    try {
      const response = await WishlistServices.AddToWishList(productId);
      Toast.show({ type: "success", text1: "Added to wishlist successfully" });
      dispatch(GetAllWishList());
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

export const DeleteFromWishList = createAsyncThunk(
  "wishlist/delete",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await WishlistServices.DeleteFromWishList(productId);
      Toast.show({
        type: "success",
        text1: "Removed from wishlist successfully",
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

export const wishListSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    clearWishlist: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(DeleteFromWishList.fulfilled, (state, action) => {
        state.wishlist = state.wishlist.filter(
          (item) => item._id !== action.meta.arg,
        );
      })
      .addCase(GetAllWishList.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(GetAllWishList.fulfilled, (state, action) => {
        state.isLoading = false;
        state.wishlist = action.payload?.data ?? [];
      })
      .addCase(GetAllWishList.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { clearWishlist } = wishListSlice.actions;
export default wishListSlice.reducer;
