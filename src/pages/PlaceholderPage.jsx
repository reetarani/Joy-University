import usePageTitle from "../hooks/usePageTitle.js";

// Stand-in for pages whose content isn't built yet. Replace it per route in App.jsx.
export default function PlaceholderPage({ title }) {
  usePageTitle(title);
  return (
    <section className="section">
      <div className="container"><h1>{title}</h1></div>
    </section>
  );
}