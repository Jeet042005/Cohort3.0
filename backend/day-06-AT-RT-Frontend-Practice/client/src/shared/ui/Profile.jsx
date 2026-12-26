import React, { useContext, useEffect } from "react";
import { AuthContext } from "../state/AuthProvider";
import axiosIntance from "../../utilities/useApis";

const Profile = () => {
  const { loggedInUser, setLoggedInUser } = useContext(AuthContext);

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await axiosIntance.get("/auth/me");
        console.log(res);
      } catch (error) {
        return Promise.reject(error);
      }
    };
    getUser();
  }, []);

  return (
    <div>
      <p>Name : {loggedInUser?.name}</p>
      <p>Email : {loggedInUser?.email}</p>
    </div>
  );
};

export default Profile;
