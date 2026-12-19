import Logo from "./Logo.jsx";
import Navbar from "./NavBar.jsx";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />
        <Navbar />
      </div>
    </header>
  );
}
