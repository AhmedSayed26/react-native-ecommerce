import client from "../../api/client";

const ProductsServices = {
  // This function is used to get all products
  // method : GET
  // endpoint : /products
  // body : none
  // }
  async getProducts({ page, limit, signal }) {
    const response = await client.get("/products", {
      params: { page, limit },
      signal,
    });
    return response.data;
  },

  // get Get specific Product
  // method : GET
  // endpoint : /products/:id
  async getSpecificProduct(productId, { signal } = {}) {
    const response = await client.get(`/products/${productId}`, { signal });
    return response.data;
  },
};

export default ProductsServices;
