import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router";
import { loginUserAction } from "../state/authAction";

export const useAuth = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const from = location.state?.from;

  const loginForm = async (data) => {
    try {
      dispatch(loginUserAction(data));

      navigate(from?.pathname || "/", {
        replace: true,
      });

      reset();
    } catch (error) {
      console.log("Login Failed", error);
    }
  };

  return {
    register,
    handleSubmit,
    reset,
    errors,
    loginForm,
  };
};
