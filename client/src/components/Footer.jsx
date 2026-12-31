
import { motion } from "framer-motion";
import "../assets/css/Footer.css";

const footerItem = {
    hidden: {
        opacity: 0,
        y: 25,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut",
        },
    },
};

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <motion.div
                className="footer-container"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                    hidden: {},
                    visible: {
                        transition: {
                            staggerChildren: 0.2,
                        },
                    },
                }}
            >
                <motion.div
                    className="footer-brand"
                    variants={footerItem}
                >
                    <a
                        href="#home"
                        className="footer-logo"
                        aria-label="Mitesh - Back to home"
                    >
                        Mitesh<span aria-hidden="true">.</span>
                    </a>

                    <p>
                        MERN Stack Developer passionate about
                        building modern web applications.
                    </p>
                </motion.div>

                <motion.nav
                    className="footer-links"
                    aria-label="Footer navigation"
                    variants={footerItem}
                >
                    <h4>Quick Links</h4>

                    {[
                        ["Home", "#home"],
                        ["About", "#about"],
                        ["Skills", "#skills"],
                        ["Projects", "#projects"],
                        ["Contact", "#contact"],
                    ].map(([label, href]) => (
                        <motion.a
                            key={label}
                            href={href}
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                        >
                            {label}
                        </motion.a>
                    ))}
                </motion.nav>

                <motion.div
                    className="footer-socials"
                    variants={footerItem}
                >
                    <h4>Connect With Me</h4>

                    <motion.a
                        href="https://github.com/webdevMitesh"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Visit my GitHub profile (opens in a new tab)"
                        whileHover={{ x: 5 }}
                    >
                        GitHub <span aria-hidden="true">↗</span>
                    </motion.a>

                    <motion.a
                        href="https://www.linkedin.com/in/mitesh-nadiyapara-8bb824293/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Visit LinkedIn (opens in a new tab)"
                        whileHover={{ x: 5 }}
                    >
                        LinkedIn <span aria-hidden="true">↗</span>
                    </motion.a>
                </motion.div>
            </motion.div>

            <motion.div
                className="footer-bottom"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
            >
                <p>
                    © {currentYear} Mitesh. All rights reserved.
                </p>

                <motion.a
                    href="#home"
                    className="back-to-top"
                    aria-label="Back to top of page"
                    whileHover={{ y: -4 }}
                >
                    Back to Top <span aria-hidden="true">↑</span>
                </motion.a>
            </motion.div>
        </footer>
    );
}

export default Footer;
