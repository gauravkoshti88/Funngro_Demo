import { Link } from "react-router-dom";
import Seo from "../components/common/Seo.jsx";

export default function NotFoundPage() {
  return (
    <main className="container not-found">
      <Seo title="Page not found | Funngro project" description="The requested page could not be found." />
      <h1>Page not found</h1>
      <p>The page you are looking for may have moved.</p>
      <Link className="button" to="/">Back to home</Link>
    </main>
  );
}
