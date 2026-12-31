
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "../assets/css/Navbar.css";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
];

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="site-header">
            <nav className="navbar" aria-label="Main navigation">
                <a
                    href="#home"
                    className="navbar-logo"
                    onClick={closeMenu}
                    aria-label="Mitesh - Home"
                >
                    Mitesh<span aria-hidden="true">.</span>
                </a>

                {/* Desktop Navigation */}
                <div
                    className="navbar-links"
                    aria-label="Desktop navigation"
                >
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href}>
                            {link.name}
                        </a>
                    ))}
                </div>

                <a href="#contact" className="navbar-cta">
                    Let's Talk
                </a>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    className={`mobile-menu-btn ${menuOpen ? "active" : ""}`}
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label={
                        menuOpen
                            ? "Close navigation menu"
                            : "Open navigation menu"
                    }
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    <span aria-hidden="true"></span>
                    <span aria-hidden="true"></span>
                    <span aria-hidden="true"></span>
                </button>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            className="mobile-nav"
                            id="mobile-navigation"
                            aria-label="Mobile navigation"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{
                                duration: 0.3,
                                ease: "easeInOut",
                            }}
                        >
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={closeMenu}
                                    initial={{ opacity: 0, x: -15 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -15 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    {link.name}
                                </motion.a>
                            ))}

                            <a
                                href="#contact"
                                className="mobile-nav-cta"
                                onClick={closeMenu}
                            >
                                Let's Talk
                            </a>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}

export default Navbar;
