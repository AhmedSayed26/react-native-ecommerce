import client from "../../api/client";

const CartServices = {
  /**
   * add product to Cart
   */
  async AddProductToCart(productId) {
    const response = await client.post("/cart", { productId });
    return response.data;
  },

  /**
   * Get user Cart
   */
  async GetUserCart() {
    const response = await client.get("/cart");
    return response.data;
  },

  /**
   * clear cart
   */
  async ClearUserCart() {
    const response = await client.delete("/cart");
    return response.data;
  },

  /**
   * delete specific product
   */
  async RemoveSpecificCartItem(productId) {
    const response = await client.delete(`/cart/${productId}`);
    return response.data;
  },

  /**
   * update cart count
   */
  async UpdateCartCount(productId, count) {
    const response = await client.put(`/cart/${productId}`, { count });
    return response.data;
  },
};

export default CartServices;
