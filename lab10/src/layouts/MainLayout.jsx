import { Outlet } from "react-router-dom";
import Navbar from "../components/Task3/Navbar";

function MainLayout() {
  return (
    <div className="portal">

      <Navbar />

      <div className="portal-content">
        <Outlet />
      </div>

      <footer className="portal-footer">
        CUST Student Portal | Lab 10
      </footer>

    </div>
  );
}

export default MainLayout;
