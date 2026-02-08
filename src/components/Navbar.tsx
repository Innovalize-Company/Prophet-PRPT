import { useState, useEffect } from "react";
import { Menu, X, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({ lenis }: { lenis: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Scan", href: "#features" },
    { name: "The Oracle", href: "#about" },
    { name: "Offering", href: "#tokenomics" },
    { name: "Prophecy", href: "#roadmap" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(href);
    } else {
      // Fallback if lenis isn't ready
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-prophet-dark/80 backdrop-blur-md border-b border-prophet-purple/20" : "bg-transparent"}`}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a
          href="#"
          className="flex items-center gap-2 group"
          onClick={(e) => handleNavClick(e, "#")}
        >
          <Cpu className="text-prophet-cyan w-8 h-8 transition-transform group-hover:rotate-180 duration-700" />
          <span className="text-2xl font-bold tracking-widest text-white group-hover:text-prophet-glitch transition-colors">
            PRPT
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-code text-gray-400 hover:text-prophet-cyan transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-prophet-purple hover:bg-prophet-glitch text-white font-bold py-2 px-6 rounded-none clip-path-polygon transition-all duration-300 transform hover:scale-105 cursor-pointer">
            INITIATE
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-prophet-dark border-b border-prophet-purple/30 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xl text-gray-300 hover:text-prophet-cyan font-code"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
