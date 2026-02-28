export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerContainer">

        <div className="footerBrand">
          <h3>OnlyFans</h3>
          <p>Support your idol. Connect. Subscribe.</p>
        </div>

        <div className="footerLinks">
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>

          <div>
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Terms</a></li>
            </ul>
          </div>

          <div>
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

      </div>

      <div className="footerBottom">
        © 2025 OnlyFans. All rights reserved.
      </div>
    </footer>
  );
}