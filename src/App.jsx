import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import Academics from "./pages/Academics.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";
import { pages } from "./data/navlinks.js";
import Accreditation from "./pages/Accreditation.jsx";
import Courses from "./pages/Courses.jsx";
import Discover from "./pages/Discover.jsx";
import CurriculumStatement from "./pages/CurriculumStatement.jsx";
import FeeStructure from "./pages/FeeStructure.jsx";
import Leadership from "./pages/Leadership.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import TeachingFaculty from "./pages/TeachingFaculty.jsx";

// Pages that are built. Every other menu page shows a placeholder until you add it here.
const builtPages = {
  "/academics": <Academics />,
  "/about-us": <AboutUs />,
  "/courses": <Courses />,
  "/discover": <Discover />,
  "/leadership-and-administration": <Leadership />,
  "/teaching-faculty": <TeachingFaculty />,
  "/curriculum-statement": <CurriculumStatement />,
  "/accreditation-statement": <Accreditation />,
  "/fee-structure": <FeeStructure />,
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