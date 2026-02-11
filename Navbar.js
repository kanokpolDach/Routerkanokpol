import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <span className="navbar-brand fw-bold">My Portfolio</span>

        <div>
          <NavLink 
            to="/" 
            className="nav-link d-inline text-white"
          >
            Info
          </NavLink>

          <NavLink 
            to="/education" 
            className="nav-link d-inline text-white"
          >
            Education
          </NavLink>

          <NavLink 
            to="/hobby" 
            className="nav-link d-inline text-white"
          >
            Hobby
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
