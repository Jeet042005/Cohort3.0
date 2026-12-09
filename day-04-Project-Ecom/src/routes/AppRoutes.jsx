import React, { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "../shared/ui/pages/Home";
import MainLayout from "../app/Layout/MainLayout";
import Login from "../features/auth/ui/pages/Login";
import Register from "../features/auth/ui/pages/Register";
import { hydrateApi } from "../features/auth/api/authApi";
import { useDispatch, useSelector } from "react-redux";
import { addUser, finishHydration } from "../features/auth/state/authSlice";
import Profile from "../shared/ui/pages/Profile";
import About from "../shared/ui/pages/About";
import Products from "../features/products/ui/pages/Products";
import ProtectedRoutes from "./ProtectedRoutes";
import Wishlist from "../features/Wishlist/ui/pages/Wishlist";
import Cart from "../features/cart/ui/pages/Cart";
import { hydrateUserAction } from "../features/auth/state/authAction";

const AppRoutes = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const hydrateUser = async () => {
      try {
        dispatch(hydrateUserAction());
      } catch (error) {
        console.log(error);
      }
    };

    hydrateUser();
  }, [dispatch]);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: "/products",
          element: <Products />,
        },
        {
          path: "/login",
          element: <Login />,
        },
        {
          path: "/register",
          element: <Register />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "",
          element: <ProtectedRoutes />,
          children: [
            {
              path: "/wishlist",
              element: <Wishlist />,
            },
            {
              path: "/cart",
              element: <Cart />,
            },
            {
              path: "/profile",
              element: <Profile />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
