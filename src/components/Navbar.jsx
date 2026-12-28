function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        BOOKNEST<span>.</span>
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#books">Books</a></li>
        <li><a href="#categories">Categories</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <button className="join-btn">Join Us</button>
    </nav>
  );
}

export default Navbar;