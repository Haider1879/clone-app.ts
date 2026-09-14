import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function HomePage() {
  const { user, logout } = useAuth();

  return (
    <div className="homepage">
      <h1>Welcome to the Homepage</h1>
      {user ? (
        <div>
          <p>Hello, {user.username}!</p>
          <button onClick={logout}>Log out</button>
        </div>
      ) : (
        <p>Please <Link to="/login">log in</Link> to continue.</p>
      )}
    </div>
  );
}
