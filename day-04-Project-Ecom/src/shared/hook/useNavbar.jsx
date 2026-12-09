import { useQuery } from "@tanstack/react-query";
import { categoryList } from "../api/navbarApi";
import { useState } from "react";
import { House, Info, Package } from "lucide-react";
import { useNavigate } from "react-router";
import { IoEllipseSharp } from "react-icons/io5";

export const useNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { data } = useQuery({
    queryKey: ["categoryList"],
    queryFn: categoryList,
  });

  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", icon: House, to: "/" },
    { name: "Products", icon: Package, to: "/products" },
    { name: "About", icon: Info, to: "/about" },
  ];

  const cartCount = 2;
  const wishlistCount = 5;

  const handleCategories = (e) => {
    const selectedCategory = e.target.value;

    navigate(`/products?category=${selectedCategory.trim()}`);
    if (selectedCategory.trim()) {
      navigate(`/products?category=${selectedCategory}`);
    } else {
      navigate(`/products`);
    }
  };

  return {
    data,
    cartCount,
    wishlistCount,
    handleCategories,
    navLinks,
    menuOpen,
    setMenuOpen,
    search,
    setSearch,
    navigate,
  };
};
