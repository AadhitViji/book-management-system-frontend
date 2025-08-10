import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">📚 Book Manager</Link>
      <div className="navbar-nav">
        <Link className="nav-link" to="/">Books</Link>
        <Link className="nav-link" to="/add">Add Book</Link>
        <Link className="nav-link" to="/login">Login</Link>
        <Link className="nav-link" to="/register">Register</Link>
      </div>
      <button className="btn btn-outline-light ms-auto" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}
