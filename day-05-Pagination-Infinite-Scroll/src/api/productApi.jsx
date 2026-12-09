import axios from "axios";

export const fetchProducts = async (page, limit) => {
  try {
    let skip = (page - 1) * limit;

    let res = await axios.get(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
    );

    return res.data;
  } catch (error) {
    console.log(error);
  }
};
