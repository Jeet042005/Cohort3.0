import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addUser } from "../app/slice/loginSlice";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { useState } from "react";

export const useAuth = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    getValues,
  } = useForm({ mode: "onChange" });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const storedUsers = localStorage.getItem("registeredUsers");
    return storedUsers ? JSON.parse(storedUsers) : [];
  });

  const registerForm = (data) => {
    setRegisteredUsers([...registeredUsers, data]);
    localStorage.setItem(
      "registeredUsers",
      JSON.stringify([...registeredUsers, data]),
    );

    navigate("/login");
    reset();
  };

  const loginForm = (data) => {
    let findUser = registeredUsers.find((user) => user.email === data.email);

    if (!findUser) {
      toast.error("Invalid User");
      reset();
      return;
    }

    if (findUser && findUser.password === data.password) {
      toast.success("Login Sucessfull.");
      dispatch(addUser(findUser));
      localStorage.setItem("LoggedInUser", JSON.stringify(findUser));
      navigate("/");
    } else {
      toast.error("Invalid email or password.");
    }

    reset();
  };

  return {
    register,
    handleSubmit,
    errors,
    registerForm,
    loginForm,
    getValues,
  };
};
