import { createContext, useState } from "react";

export const MyStore = createContext();

export const ContextProvider = ({ children }) => {
  const [registered, setRegister] = useState(
    JSON.parse(localStorage.getItem("registeredUsers")) || [],
  );

  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("LoggedInUser")) || null,
  );

  console.log("registered", registered);

  return (
    <MyStore.Provider
      value={{ registered, setRegister, loggedInUser, setLoggedInUser }}
    >
      {children}
    </MyStore.Provider>
  );
};
