import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <div className="container">

        <h2>SEO Demo</h2>

        <ul>

          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/services">Services</Link>
          </li>

          <li>
            <Link to="/blog">Blog</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>

        </ul>

      </div>
    </nav>
  );
}