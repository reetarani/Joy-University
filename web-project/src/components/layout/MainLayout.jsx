import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import TopBar from "./TopBar.jsx";
import AnnouncementBar from "./AnnouncementBar.jsx";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import ScrollToTop from "../common/ScrollToTop.jsx";
import useScrollReveal from "../../hooks/useScrollReveal.js";

export default function MainLayout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useScrollReveal(pathname);

  return (
    <div className="app">
      <a className="skip-link" href="#content">Skip to content</a>
      <TopBar />
      <AnnouncementBar />
      <Header />
      <main id="content" className="app__main"><Outlet /></main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}