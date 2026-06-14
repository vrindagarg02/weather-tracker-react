import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <Link to="/">Home</Link>

      {" | "}

      <Link to="/about">About</Link>

      {" | "}

      <Link to="/user/1">User 1</Link>

      {" | "}

      <Link to="/user/2">User 2</Link>

      {" | "}

      <Link to="/user/3">User 3</Link>
      {" | "}
      <Link to="/login">Login</Link>
    </div>
  );
}

export default Navbar;