import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">Drive Royal</Link>
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="btn btn-outline-light btn-sm ms-2 mt-1" to="/add">
              + Add Car
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;