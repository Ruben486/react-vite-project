import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import logo from "../../logo.svg";
import Home from "../pages/Home";
import About from "../pages/About";
import Users from "../pages/Users";
import { ShoppingPage } from "../02-components-patterns/pages/ShoppingPage";

export const AppNavigation = () => {
  return (
    <BrowserRouter>
      <div className="main-layout">
        <nav>
          <img src={logo} alt="React Logo" />
          <ul>
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Shoping
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/user"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Users
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                About
              </NavLink>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<ShoppingPage />} />
          <Route path="about" element={<About />} />
          <Route path="user" element={<Users />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};
