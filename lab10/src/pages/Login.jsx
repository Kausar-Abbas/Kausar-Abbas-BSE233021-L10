import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    login(name);
    navigate("/");
  }

  return (
    <div className="card login-card">

      <h2>Student Login</h2>

      <p>Enter your name to access the portal.</p>

      <form onSubmit={handleSubmit}>

        <label>Full Name</label>

        <input
          value={name}
          placeholder="Enter your name"
          onChange={e => setName(e.target.value)}
        />

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <button type="submit">
          Login
        </button>

      </form>
    </div>
  );
}

export default Login;
