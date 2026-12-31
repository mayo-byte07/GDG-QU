import React, { useState, useEffect } from "react";
import {
  FaHome,
  FaUsers,
  FaCalendarAlt,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaProjectDiagram,
  FaUserCircle,
  FaArrowRight,
} from "react-icons/fa";
import gdg_long from "../assets/logos/gdg_long.png";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const colors = {
  blue: "#4285f4",
  green: "#34a853",
  yellow: "#f9ab00",
  red: "#ea4335",
};

const navLinks = [
  { name: "Home", icon: <FaHome />, color: colors.blue, href: "/" },
  { name: "Team", icon: <FaUsers />, color: colors.green, href: "/team" },
  {
    name: "Events",
    icon: <FaCalendarAlt />,
    color: colors.yellow,
    href: "/events",
  },
  {
    name: "Contributions",
    icon: <FaProjectDiagram />,
    color: colors.red,
    href: "/contributions",
  },
  {
    name: "Contact Us",
    icon: <FaEnvelope />,
    color: colors.green,
    href: "/contact",
  },
];

const Navbar = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Signature Google 4-color top accent */}
      <div aria-hidden="true" className="h-[3px] w-full grid grid-cols-4">
        <span style={{ backgroundColor: colors.blue }} />
        <span style={{ backgroundColor: colors.red }} />
        <span style={{ backgroundColor: colors.yellow }} />
        <span style={{ backgroundColor: colors.green }} />
      </div>

      <nav
        aria-label="Primary navigation"
        className={`relative transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_-12px_rgba(26,54,80,0.18)] border-slate-200/80 py-2.5"
            : "bg-white/95 backdrop-blur-md border-slate-200/60 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center gap-4">
            {/* Brand Logo */}
            <Link
              to="/"
              className="group flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] rounded-xl"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <img
                src={gdg_long}
                alt="GDG Logo"
                className="h-9 sm:h-10 lg:h-11 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            {/* Desktop Floating Capsule Track */}
            <div className="hidden lg:flex items-center gap-3">
              <div
                className="flex items-center gap-1 p-1.5 rounded-2xl bg-slate-100/85 border border-slate-200/75"
                onMouseLeave={() => setHoveredHref(null)}
              >
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  const hovered = hoveredHref === link.href;

                  return (
                    <Link
                      key={link.name}
                      to={link.href}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setHoveredHref(link.href)}
                      onFocus={() => setHoveredHref(link.href)}
                      onBlur={() => setHoveredHref(null)}
                      className={`group relative px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-2 border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] ${
                        active
                          ? "text-white shadow-sm border-transparent"
                          : hovered
                          ? "text-slate-950 -translate-y-[1px] shadow-sm"
                          : "text-slate-700 border-transparent bg-transparent"
                      }`}
                      style={
                        active
                          ? { backgroundColor: link.color }
                          : hovered
                          ? {
                              backgroundColor: `${link.color}1c`,
                              borderColor: `${link.color}55`,
                              boxShadow: `0 6px 16px -8px ${link.color}`,
                            }
                          : undefined
                      }
                    >
                      <span
                        className={`text-xs transition-transform duration-200 ${
                          hovered || active ? "scale-110" : ""
                        }`}
                        style={{
                          color: active ? "#ffffff" : link.color,
                        }}
                      >
                        {link.icon}
                      </span>
                      <span>{link.name}</span>

                      {active && (
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-white/95 ml-0.5"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Auth / Dashboard CTA */}
              <Link
                to={user ? "/dashboard" : "/signin"}
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-[#1a73e8] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_-4px_rgba(26,115,232,0.5)] hover:bg-[#1557b0] hover:-translate-y-[1px] hover:shadow-[0_10px_22px_-4px_rgba(26,115,232,0.65)] active:translate-y-0 active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8ab4f8] focus-visible:ring-offset-2"
              >
                <FaUserCircle className="text-base" />
                <span>{user ? "My Dashboard" : "Sign in / Sign up"}</span>
                <FaArrowRight className="text-xs opacity-80 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Mobile / Tablet Trigger */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                onClick={() => setIsOpen((prev) => !prev)}
                className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]"
              >
                {isOpen ? (
                  <FaTimes size={20} style={{ color: colors.red }} />
                ) : (
                  <FaBars size={20} style={{ color: colors.blue }} />
                )}
              </button>
            </div>
          </div>

          {/* Mobile / Tablet Drawer */}
          <div
            className={`lg:hidden grid transition-all duration-300 ease-out ${
              isOpen
                ? "grid-rows-[1fr] opacity-100 pt-4 pb-2"
                : "grid-rows-[0fr] opacity-0 pointer-events-none"
            }`}
          >
            <div className="overflow-hidden">
              <div className="flex flex-col gap-1.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 p-2.5">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  const hovered = hoveredHref === link.href;

                  return (
                    <Link
                      key={link.name}
                      to={link.href}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setHoveredHref(link.href)}
                      onMouseLeave={() => setHoveredHref(null)}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-sm border transition-all duration-200 ${
                        active
                          ? "text-white shadow-sm border-transparent"
                          : hovered
                          ? "text-slate-950 translate-x-1"
                          : "text-slate-700 border-transparent bg-transparent"
                      }`}
                      style={
                        active
                          ? { backgroundColor: link.color }
                          : hovered
                          ? {
                              backgroundColor: `${link.color}1c`,
                              borderColor: `${link.color}55`,
                            }
                          : undefined
                      }
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="text-base"
                          style={{ color: active ? "#ffffff" : link.color }}
                        >
                          {link.icon}
                        </span>
                        <span>{link.name}</span>
                      </span>
                      {active && (
                        <span className="text-[11px] uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
                          Active
                        </span>
                      )}
                    </Link>
                  );
                })}

                <div className="h-px bg-slate-200 my-1" />

                <Link
                  to={user ? "/dashboard" : "/signin"}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2.5 rounded-xl bg-[#1a73e8] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1557b0] transition-colors"
                >
                  <FaUserCircle className="text-base" />
                  <span>{user ? "My Dashboard" : "Sign in / Sign up"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-[#4285f4]/70 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </nav>
    </header>
  );
};

export default Navbar;