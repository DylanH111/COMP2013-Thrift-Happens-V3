import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function NavBar() {
  const { currentUser, isAuthenticated, handleLogout } = useAuth();

  return (
    <div className="NavBar">
      <img src="src\assets\images\logo.png" alt="" width="150px" />

      <Link to="/browse">Browse</Link>

      {!isAuthenticated && (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}

      {isAuthenticated && currentUser?.role === "customer" && (
        <Link to="/shop">Shop</Link>
      )}

      {isAuthenticated && currentUser?.role === "admin" && (
        <Link to="/admin">Inventory</Link>
      )}

      {isAuthenticated && (
        <>
          <span>Welcome, {currentUser?.username}</span>
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </div>
  );
}