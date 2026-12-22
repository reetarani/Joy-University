import Button from "../components/common/Button.jsx";
import usePageTitle from "../hooks/usePageTitle.js";
import "./NotFound.css";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <section className="section not-found">
      <div className="container">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Button to="/">Back to Home</Button>
      </div>
    </section>
  );
}