import { Link } from "react-router";
import { UseTheme } from "../context/ThemeContext";

function NavBar() {
  const { toggleTheme } = UseTheme();

  return (
    <nav>
      <ul className="navigation">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>About</li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
        <li>
          <button onClick={toggleTheme} className="toggle-btn">
            Toggle Theme
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
