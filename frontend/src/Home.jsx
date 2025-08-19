import { NavLink, Outlet } from "react-router-dom";
import "./Home.css"; // 👈 import CSS

export const Home = () => {
  return (
    <>
      <nav className="navbar">
        <NavLink to="/register" className="nav-link">
          Register
        </NavLink>
        <NavLink to="/login" className="nav-link">
          Login
        </NavLink>
      </nav>
      <div className="content">
        <Outlet />
      </div>
    </>
  );
};
