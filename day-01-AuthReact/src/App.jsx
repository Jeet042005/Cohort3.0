import AppRoutes from "./routes/AppRoutes";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import { ToastContainer } from "react-toastify";

const App = () => {
  return (
    <div>
      <Navbar />
      <AppRoutes />
      <Footer />
      <ToastContainer />
    </div>
  );
};

export default App;
