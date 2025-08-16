import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Deteksi scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isProfilPage = [
    "/profil",
    "/instruktur",
    "/organisasi/himpunan",
    "/organisasi/codebar",
    "/organisasi/codeplay",
    "/prestasi-siswa",
    "/milestone",
    "/profesi",
  ].includes(location.pathname);

  const textColor = isProfilPage && !isScrolled ? "text-white" : "text-black";

  const navItems = [
    { label: "Beranda", path: "/" },
    { label: "Profil", path: "/profil" },
    { label: "Instruktur", path: "/instruktur" },
    { label: "Organisasi", path: "/organisasi" },
    { label: "Karya", path: "/karya" },
    { label: "Prestasi Siswa", path: "/prestasi-siswa" },
    { label: "Outfit", path: "/outfit" },
    { label: "Milestone", path: "/milestone" },
    { label: "Alumni", path: "/alumni" },
    { label: "Profesi", path: "/profesi" },
  ];

  // Cek apakah menu Organisasi aktif di semua sub-route
  const isOrganisasiActive = location.pathname.startsWith("/organisasi");

  return (
    <>
      <nav
        className={`transition-all duration-300 font-medium px-6 md:px-12 lg:px-20 py-4 flex justify-between items-center ${
          isScrolled
            ? "sticky top-0 left-0 w-full z-50 backdrop-blur-lg bg-white/60 shadow-md border-white/20"
            : ""
        }`}
      >
        {/* Logo */}
        <Link to="/">
          <img
            src="https://pboshowcase.netlify.app/_nuxt/PPLG.8a23c6ac.png"
            alt="Logo"
            className="w-10 sm:w-11"
          />
        </Link>

        {/* Desktop Menu */}
        <ul
          className={`hidden lg:flex gap-6 font-poppins text-sm lg:text-base ${textColor}`}
        >
          {navItems.map((item) => {
            const isActive =
              item.label === "Organisasi"
                ? isOrganisasiActive
                : location.pathname === item.path;

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`relative pb-1 transition duration-300 
                    after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] 
                    after:bg-teal-400 after:scale-x-0 after:origin-center after:transition-transform after:duration-300
                    hover:after:scale-x-100
                    ${
                      isActive
                        ? "text-teal-400 font-semibold after:scale-x-100"
                        : "hover:text-teal-400"
                    }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile Toggle */}
        <button
          className={`lg:hidden ${textColor}`}
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="cursor-pointer" size={26} />
        </button>
      </nav>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-[1px] z-[90]"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar - Mobile */}
      <div
        className={`fixed top-0 right-0 h-full w-72 max-w-[80vw] z-[100] transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } backdrop-blur-lg bg-white/60 shadow-md border-white`}
      >
        <div className="flex justify-between items-center px-6 py-5 border-b border-white/30">
          <h2 className="text-black font-bold text-lg">Menu</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-black cursor-pointer"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <ul className="flex flex-col gap-4 p-6 text-black font-poppins">
          {navItems.map((item) => {
            const isActive =
              item.label === "Organisasi"
                ? isOrganisasiActive
                : location.pathname === item.path;

            return (
              <li key={item.path} className="relative group">
                <Link
                  to={item.path}
                  className={`relative flex items-center py-1 pl-4 transition-colors duration-300
                    ${
                      isActive
                        ? "text-teal-500 font-semibold"
                        : "hover:text-teal-500"
                    }`}
                  onClick={() => setIsOpen(false)}
                >
                  {/* Garis kiri animasi */}
                  <span
                    className={`absolute left-0 top-0 h-full w-[4px] bg-teal-500 rounded-r transition-all duration-300 ease-in-out origin-top
                      ${
                        isActive
                          ? "scale-y-100 opacity-100"
                          : "scale-y-0 opacity-0 group-hover:opacity-100 group-hover:scale-y-100"
                      }`}
                  ></span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default Navbar;
