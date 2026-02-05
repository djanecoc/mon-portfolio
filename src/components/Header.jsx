import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active section detection based on scroll position
      const sections = ['hero', 'about', 'projects', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(`#${section}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: "#hero" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.projects, href: "#projects" },
    { name: t.nav.contact, href: "#contact" },
  ];

  return (
    <header className={`fixed z-50 left-0 right-0 flex justify-center transition-all duration-500 ${isScrolled ? 'top-6 px-4' : 'top-0 px-0'}`}>
      <div className={`flex items-center justify-between transition-all duration-500 relative z-[70] ${isScrolled
        ? 'w-[95%] md:w-[850px] glass rounded-full px-6 py-3 shadow-lg'
        : 'w-full bg-base/80 backdrop-blur-md border-b border-line px-10 py-5 rounded-none'
        }`}>

        {/* Logo */}
        <a href="#hero" className="font-serif font-bold text-xl tracking-tight text-ink hover:text-accent transition-colors z-[70] relative">
          KVP<span className="text-accent">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors relative group ${activeSection === link.href ? "text-accent" : "text-ink/80 hover:text-accent"
                }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${activeSection === link.href ? "w-full" : "w-0 group-hover:w-full"
                }`}></span>
            </a>
          ))}

          {/* Language Switcher Desktop */}
          <button
            onClick={toggleLanguage}
            aria-label="Toggle language"
            className="flex items-center gap-1 text-sm font-medium text-ink hover:text-accent transition-colors border-l border-ink/10 pl-4 ml-2"
          >
            <Globe size={16} />
            <span className="uppercase text-xs">{language}</span>
          </button>

          <a href="#contact" className="bg-ink text-white text-sm px-5 py-2 rounded-full hover:bg-accent hover:text-white transition-colors shadow-md ml-4">
            {t.nav.cta}
          </a>
        </nav>

        {/* Mobile Toggle Button */}
        <div className="md:hidden flex items-center gap-4 z-[70] relative">
          <button
            onClick={toggleLanguage}
            aria-label="Toggle language"
            className="flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors"
          >
            <span className="uppercase">{language}</span>
          </button>
          <button
            className="w-10 h-10 flex items-center justify-center rounded-full bg-ink/5 hover:bg-ink/10 text-ink transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Full Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-base z-[60] flex flex-col items-center justify-center h-screen w-screen"
          >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-[50vh] h-[50vh] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[30vh] h-[30vh] bg-ink/5 blur-[80px] rounded-full pointer-events-none" />

            <nav className="flex flex-col items-center gap-8 relative z-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                  className={`text-4xl md:text-5xl font-serif font-bold transition-colors ${activeSection === link.href ? "text-accent" : "text-ink hover:text-accent"
                    }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-8"
              >
                <a
                  href="#contact"
                  className="bg-accent text-white text-lg px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-ink transition-all"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t.nav.cta}
                </a>
              </motion.div>
            </nav>

            {/* Footer info in menu */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-10 left-0 right-0 text-center text-ink/40 text-sm font-medium uppercase tracking-widest"
            >
              Kacou Victoire Promesse
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
