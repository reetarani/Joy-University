import { useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import Navbar from "./NavBar.jsx";
import "./Header.css";

export default function Header() {
  const { pathname } = useLocation();

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />
        <Navbar key={pathname} collapsed />
      </div>
    </header>
  );
}