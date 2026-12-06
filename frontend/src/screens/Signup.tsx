import axios from "axios";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserContext, type UserData } from "../context/UserContext";
import "./Auth.css";

type Gender = "Male" | "Female" | "Others";

export function Signup() {
  const navigate = useNavigate();
  const { setUserSession } = useUserContext();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [channelName, setChannelName] = useState("");
  const [gender, setGender] = useState<Gender>("Others");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post<{
        token: string;
        user: UserData;
      }>("http://localhost:3000/api/signup", {
        username,
        password,
        channelName,
        gender,
      });

      setUserSession(response.data.token, response.data.user);
      navigate("/");
    } catch (error) {
      console.error("Sign-up failed:", error);
      setError(
        axios.isAxiosError(error) && error.response?.status === 409
          ? "That username is already taken."
          : "Unable to create your account. Check your details and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card auth-card--signup">
        <div className="auth-card__brand" aria-hidden="true">
          <span />
        </div>
        <h1>Create your account</h1>
        <p className="auth-card__intro">
          Join the community and start sharing videos.
        </p>

        <form className="auth-form" onSubmit={signUp}>
          <label className="auth-field">
            Username
            <input
              type="text"
              name="username"
              autoComplete="username"
              placeholder="Choose a username"
              minLength={3}
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>

          <label className="auth-field">
            Channel name
            <input
              type="text"
              name="channelName"
              placeholder="Name your channel"
              required
              value={channelName}
              onChange={(event) => setChannelName(event.target.value)}
            />
          </label>

          <label className="auth-field">
            Password
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              placeholder="Create a password"
              minLength={6}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          <label className="auth-field">
            Gender
            <select
              name="gender"
              value={gender}
              onChange={(event) => {
                const value = event.target.value;
                if (value === "Male" || value === "Female" || value === "Others") {
                  setGender(value);
                }
              }}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Others">Others</option>
            </select>
          </label>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="auth-card__footer">
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </section>
    </main>
  );
}