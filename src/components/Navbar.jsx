export default function Navbar() {
  return (
    <header className="header">
      <a className="brand" href="#">
        <div className="logoBox">
          <span className="logoLetter">OF</span>
        </div>

        <span className="brandText">
          Only<span className="blueText">Fans</span>
        </span>
      </a>

      <nav className="nav">
        <a href="#">Features</a>
        <a href="#">Enterprise</a>
        <a href="#">Support</a>
        <a href="#">Pricing</a>
      </nav>
    </header>
  );
}