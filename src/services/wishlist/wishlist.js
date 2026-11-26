import client from "../../api/client";

const WishlistServices = {
  async AddToWishList(productId) {
    const response = await client.post("/wishlist", { productId });
    return response.data;
  },

  async DeleteFromWishList(productId) {
    const response = await client.delete(`/wishlist/${productId}`);
    return response.data;
  },

  async GetAllWishList() {
    const response = await client.get("/wishlist");
    return response.data;
  },
};

export default WishlistServices;
