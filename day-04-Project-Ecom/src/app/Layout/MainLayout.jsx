import Navbar from "../../shared/ui/component/Navbar";
import { Outlet } from "react-router";
import Footer from "../../shared/ui/component/Footer";

const MainLayout = () => {
  return (
    <div className="">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainLayout;
