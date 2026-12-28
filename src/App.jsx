import Navbar from "./components/Navbar";
import About from "./components/about";
import Books from "./components/Books";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      {/* HOME SECTION */}
      <section id="home" className="hero">
        <span className="hero-label">YOUR PERSONAL DIGITAL LIBRARY</span>
        <h1>Welcome to BOOKNEST</h1>
        <p>Your World of Books.</p>
        <button>Explore Books</button>
      </section>

      {/* ABOUT SECTION */}
      <About />

      {/* BOOKS SECTION */}
      <Books />

    </>
  );
}

export default App;