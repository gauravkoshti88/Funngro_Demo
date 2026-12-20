import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand footer-brand" to="/">fun<span>ngro</span>.</Link>
          <p>Independent student project concept. Not the official Funngro website.</p>
        </div>
        <div>
          <strong>Explore</strong>
          <p><Link to="/">Home</Link></p>
          <p><Link to="/teen">For Teens</Link></p>
          <p><a href="https://www.funngro.com/" target="_blank" rel="noreferrer">Official website</a></p>
        </div>
      </div>
      <div className="container footer-bottom">
        © 2026 Student website demo. All brand names belong to their respective owners.
      </div>
    </footer>
  );
}
