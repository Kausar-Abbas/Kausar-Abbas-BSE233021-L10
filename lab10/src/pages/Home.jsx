import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { user } = useAuth();

  return (
    <div className="portal-welcome">

      <h1>
        Welcome, {user ? user.name : "Guest"}!
      </h1>

      <p>
        Welcome to the CUST Student Portal.
        Browse students and view their details.
      </p>

      <Link
        className="link-button"
        to={user ? "/students" : "/login"}
      >
        {user ? "Browse Students" : "Login to Continue"}
      </Link>

    </div>
  );
}

export default Home;
