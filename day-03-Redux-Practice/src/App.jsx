import React from "react";
import Navbar from "./component/Navbar";
import Home from "./pages/Home";
import Footer from "./component/Footer";
import About from "./pages/About";
import Products from "./pages/Product";
import Login from "./pages/Login";
import Register from "./pages/Register";

const App = () => {
  return (
    <div>
      <Navbar />
      {/* <Home /> */}
      {/* <About /> */}
      <Products />
      <Login />
      <Register />
      <Footer />
    </div>
  );
};

export default App;
