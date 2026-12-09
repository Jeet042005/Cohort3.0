import { api } from "../../../config/api";

export const getProducts = async () => {
  try {
    let res = await api.get("/products?limit=100");
    return res.data.products;
  } catch (error) {
    console.log("ProductPage Error ->> ", error);
  }
};

export const getProductByCategory = async (category) => {
  try {
    let res = await api.get(`/products/category/${category}`);
    return res.data.products;
  } catch (error) {
    console.log("getProductByCategory", error);
    return error;
  }
};

export const getSearchProduct = async (search) => {
  try {
    let res = await api.get(`products/search?q=${search}`);
    return res.data.products;
  } catch (error) {
    console.log("Search Error", error);
  }
};
