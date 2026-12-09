import { api } from "../../config/api";

export const categoryList = async () => {
  try {
    let res = await api.get("products/categories");
    return res;
  } catch (error) {
    console.log("get product by category error", error);
  }
};
