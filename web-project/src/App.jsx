import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";
import NotFound from "./pages/NotFound.jsx";
import { pages } from "./data/navlinks.js";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        {/* Every other menu page gets a route automatically. Replace the element when you build the page. */}
        {pages.filter((p) => p.path !== "/").map((p) => (
          <Route key={p.path} path={p.path} element={<PlaceholderPage title={p.label} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}