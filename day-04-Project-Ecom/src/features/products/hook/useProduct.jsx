import { useQuery } from "@tanstack/react-query";
import {
  getProductByCategory,
  getProducts,
  getSearchProduct,
} from "../api/productApi";
import { useSearchParams } from "react-router";

export const useProducts = () => {
  const [searchParam] = useSearchParams();

  const cateory = searchParam.get("category");
  const search = searchParam.get("search");

  const { data, isPending, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const { data: productByCategory, isPending: pendingCategory } = useQuery({
    queryKey: ["categoryProduct", cateory],
    queryFn: () => getProductByCategory(cateory),
  });

  const { data: searchProduct, isPending: searchPending } = useQuery({
    queryKey: ["searchProduct", search],
    queryFn: () => getSearchProduct(search),
  });

  const handleAddToCart = (product) => {
    console.log("Added to cart ->", product);
  };

  const handleToggleWishlist = (product) => {
    console.log("Added to cart ->", product);
  };

  return {
    data,
    isPending,
    error,
    handleAddToCart,
    handleToggleWishlist,
    productByCategory,
    pendingCategory,
    searchProduct,
    searchPending,
    search,
    cateory,
  };
};
