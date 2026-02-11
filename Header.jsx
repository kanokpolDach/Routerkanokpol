import { NavLink } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <span className="navbar-brand fw-bold">My Portfolio</span>

        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <NavLink
              to="/"
              className={({ isActive }) =>
                "nav-link text-white px-3" +
                (isActive ? " fw-bold border-bottom border-white" : "")
              }
            >
              Info
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/education"
              className={({ isActive }) =>
                "nav-link text-white px-3" +
                (isActive ? " fw-bold border-bottom border-white" : "")
              }
            >
              Education
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/hobby"
              className={({ isActive }) =>
                "nav-link text-white px-3" +
                (isActive ? " fw-bold border-bottom border-white" : "")
              }
            >
              Hobby
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Header;
