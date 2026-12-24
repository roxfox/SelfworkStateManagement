import { Link } from "react-router-dom";
// Link permette di navigare tra le pagine senza ricaricare il browser.
function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      {" | "}
      <Link to="/posts">Posts</Link>
    </nav>
  );
}

export default Navbar;