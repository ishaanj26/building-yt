import { Link, useNavigate } from "react-router-dom";
import "./Appbar.css";

export function Appbar() {
  const navigate = useNavigate();

  return (
    <header className="appbar">
      <Link className="appbar__brand" to="/" aria-label="My App home">
        <span className="appbar__logo" aria-hidden="true">
          <span />
        </span>
        <span>My App</span>
      </Link>

      <nav className="appbar__actions" aria-label="Main navigation">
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
        <button className="appbar__profile" type="button">
          <span className="appbar__avatar" aria-hidden="true">
            P
          </span>
          <span>Profile</span>
        </button>
      </nav>
    </header>
  );
}