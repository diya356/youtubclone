import { FaSearch, FaBell, FaMicrophone, FaVideo } from "react-icons/fa";

export default function Navbar({ search, setSearch, dark, setDark }) {
  return (
    <div className={`nav ${dark ? "dark" : ""}`}>

      {/* LEFT - LOGO */}
      <div className="nav-left">
        <div className="logo">
          <span className="logo-icon">▶</span>
          <span className="logo-text">YouTubeClone</span>
        </div>
      </div>

      {/* CENTER - SEARCH */}
      <div className="nav-search">
        <FaSearch className="search-icon" />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search videos..."
        />

        <FaMicrophone className="mic-icon" />
      </div>

      {/* RIGHT - ACTIONS */}
      <div className="nav-right">

        <button className="icon-btn">
          <FaVideo />
        </button>

        <button className="icon-btn">
          <FaBell />
        </button>

        <button
          className="theme-btn"
          onClick={() => setDark(!dark)}
        >
          {dark ? "Light" : "Dark"}
        </button>

        <div className="avatar">
          A
        </div>

      </div>

    </div>
  );
}