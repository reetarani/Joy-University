import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import Academics from "./pages/Academics.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";
import { pages } from "./data/navlinks.js";
import Accreditation from "./pages/Accreditation.jsx";

// Pages that are built. Every other menu page shows a placeholder until you add it here.
const builtPages = {
  "/academics": <Academics />,
  "/accreditation-statement": <Accreditation />,
};

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        {pages.filter((p) => p.path !== "/").map((p) => (
          <Route key={p.path} path={p.path} element={builtPages[p.path] ?? <PlaceholderPage title={p.label} />} />
        ))}
      </Route>
    </Routes>
  );
}