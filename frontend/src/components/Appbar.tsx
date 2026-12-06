import { Link, useNavigate } from "react-router-dom";
import { useUserContext } from "../context/UserContext";
import "./Appbar.css";

export function Appbar() {
  const navigate = useNavigate();
  const { userData, clearUserSession } = useUserContext();

  return (
    <header className="appbar">
      <Link className="appbar__brand" to="/" aria-label="My App home">
        <span className="appbar__logo" aria-hidden="true">
          <span />
        </span>
        <span>My App</span>
      </Link>

      <nav className="appbar__actions" aria-label="Main navigation">
        {userData ? (
          <>
            <button
              className="appbar__upload"
              type="button"
              onClick={() => navigate("/upload")}
            >
              <span className="appbar__upload-icon" aria-hidden="true">
                +
              </span>
              Upload
            </button>
            <button
              className="appbar__profile"
              type="button"
              onClick={() =>
                navigate(
                  `/channel/${encodeURIComponent(userData.channelName ?? userData.username)}`,
                )
              }
            >
              <span className="appbar__avatar" aria-hidden="true">
                {(userData.channelName ?? userData.username)
                  .charAt(0)
                  .toUpperCase()}
              </span>
              <span>Profile</span>
            </button>
            <button
              className="appbar__profile"
              type="button"
              onClick={() => {
                clearUserSession();
                navigate("/", { replace: true });
              }}
            >
              Sign out
            </button>
          </>
        ) : (
          <button
            className="appbar__profile"
            type="button"
            onClick={() => navigate("/signin")}
          >
            Sign in
          </button>
        )}
      </nav>
    </header>
  );
}