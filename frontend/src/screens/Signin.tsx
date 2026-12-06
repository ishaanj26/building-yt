import axios from "axios";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserContext, type UserData } from "../context/UserContext";
import "./Auth.css";

export function Signin() {
  const navigate = useNavigate();
  const { setUserSession } = useUserContext();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post<{
        token: string;
        user: UserData;
      }>("http://localhost:3000/api/signin", { username, password });

      setUserSession(response.data.token, response.data.user);
      navigate("/");
    } catch (error) {
      console.error("Sign-in failed:", error);
      setError("Sign-in failed. Check your username and password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-card__brand" aria-hidden="true">
          <span />
        </div>
        <h1>Welcome back</h1>
        <p className="auth-card__intro">Sign in to continue to your account.</p>

        <form className="auth-form" onSubmit={signIn}>
          <label className="auth-field">
            Username
            <input
              type="text"
              name="username"
              autoComplete="username"
              placeholder="Enter your username"
              minLength={3}
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>

          <label className="auth-field">
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              minLength={6}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="auth-card__footer">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
