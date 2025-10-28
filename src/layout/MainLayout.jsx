import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-[1440px] mx-auto w-full px-4 md:px-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
