export default function Navbar() {
  return (
    <header className="navbar" id="top">
      <nav className="nav container">
        <a href="#home" className="logo">ANN <span>SEVA</span></a>
        <button className="menu-toggle" aria-label="Toggle menu" aria-expanded="false" onClick={() => document.querySelector('.nav')?.classList.toggle('open')}>
          <span></span><span></span><span></span>
        </button>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#mission">Our Work</a>
          <a href="#donate">Donate</a>
          <a href="#contact">Contact Us</a>
        </div>
        <div className="nav-actions">
          <a href="#" className="btn btn-light">Login</a>
          <a href="#donate" className="btn btn-primary">Register</a>
        </div>
      </nav>
    </header>
  );
}
