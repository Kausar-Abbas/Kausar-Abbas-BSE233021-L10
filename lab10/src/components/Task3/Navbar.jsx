import {
  NavLink,
  useNavigate
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="portal-navbar">

      <h2>Student Portal</h2>

      <div className="nav-links">

        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/students">
          Students
        </NavLink>

        {user ? (
          <>
            <span>Hello, {user.name}</span>

            <button
              className="danger"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/login">
            Login
          </NavLink>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
