import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Suspense } from "react";
import { routes } from "./routes";
import logo from "../../logo.svg";

const LazyLoadNavigation () => {
const defaultToRoute = routes[0].to;
  return (
    <Suspense fallback={<span>cargando...</span>}>
      <BrowserRouter>
        <div className="main-layout">
          <nav>
            <img src={logo} alt="React Logo" />
            <ul>
              {routes.map(({ to, name }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) => (isActive ? "nav-active" : "")}
                  >
                    {name}
                  </NavLink>
                </li>
              ))}
              {/* <li>
              <NavLink
              to="/lazy1"
              className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
              Lazy Page 1
              </NavLink>
              </li>
              <li>
              <NavLink
              to="/lazy2"
              className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
              Lazy Page 2
              </NavLink>
              </li>
              <li>
              <NavLink
              to="/lazy3"
              className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
              Lazy Page 3
              </NavLink>
              </li> */}
            </ul>
          </nav>

          <Routes>
            {routes.map(({ path, Component }) => (
              <Route key={path} path={path} element={<Component />} />
            ))}
            ;
            {/* <Route path="/lazy1" element={<LazyPage1 />} />
          <Route path="/lazy2" element={<LazyPage2 />} />
          <Route path="/lazy3" element={<LazyPage3 />} /> */}
            {/* <Route
              path="/*"
              element={<Navigate to={defaultToRoute} replace />}
            /> */}
          </Routes>
        </div>
      </BrowserRouter>
    </Suspense>
}
