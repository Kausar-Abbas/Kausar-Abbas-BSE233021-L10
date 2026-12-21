import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="portal-welcome">

      <h1 className="not-found">404</h1>

      <h2>Page Not Found</h2>

      <p>The requested page does not exist.</p>

      <Link className="link-button" to="/">
        Go to Home
      </Link>

    </div>
  );
}

export default NotFound;
