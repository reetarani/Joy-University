import { useEffect, useState, useRef } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import Button from "../common/Button.jsx";
import { mainNav, portalLink } from "../../data/navlinks.js";
import "./NavBar.css";

export default function NavBar({ collapsed = false }) {
  const [open, setOpen] = useState(false);          // mobile menu
  const [openMenu, setOpenMenu] = useState(null);   // desktop dropdown that is open (by path)
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  // The home page menu lists sub-pages as regular links, with no dropdowns
  const items = collapsed
    ? mainNav.flatMap(({ children = [], ...item }) => [item, ...children])
    : mainNav;

  const closeAll = () => { setOpen(false); setOpenMenu(null); };
  const mouseOnly = (fn) => (e) => { if (e.pointerType === "mouse") fn(); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); toggleRef.current.focus(); } };
    const onPointer = (e) => { if (!navRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <nav ref={navRef} className={`navbar ${collapsed ? "navbar--collapsed" : ""} ${open ? "navbar--open" : ""}`} aria-label="Main">
      <button ref={toggleRef} type="button" className="navbar__toggle" aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen((o) => !o)}>
        {open ? <X size={20} /> : <Menu size={20} />} Menu
      </button>
      <ul id="main-menu" className="navbar__list">
        {items.map((item) => {
          const isOpen = openMenu === item.path;
          return (
            <li
              key={item.path}
              className={`navbar__item ${item.children ? "navbar__item--has-menu" : ""} ${isOpen ? "navbar__item--open" : ""}`}
              onPointerEnter={item.children ? mouseOnly(() => setOpenMenu(item.path)) : undefined}
              onPointerLeave={item.children ? mouseOnly(() => setOpenMenu(null)) : undefined}
              onKeyDown={(e) => { if (e.key === "Escape") setOpenMenu(null); }}
            >
              <NavLink end={item.path === "/"} to={item.path} className="navbar__link" onClick={closeAll}>
                {item.label}
              </NavLink>
              {item.children && (
                <>
                  <button
                    type="button"
                    className="navbar__sub-toggle"
                    aria-expanded={isOpen}
                    aria-label={`${item.label} submenu`}
                    onClick={() => setOpenMenu(isOpen ? null : item.path)}
                  >
                    <ChevronDown size={16} aria-hidden="true" />
                  </button>
                  <ul className="navbar__dropdown">
                    {item.children.map((c) => (
                      <li key={c.path}>
                        <NavLink to={c.path} className="navbar__dropdown-link" onClick={closeAll}>{c.label}</NavLink>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </li>
          );
        })}
        <li className="navbar__item navbar__item--portal">
          <Button to={portalLink.path} size="sm" onClick={closeAll}>{portalLink.label}</Button>
        </li>
      </ul>
    </nav>
  );
}

