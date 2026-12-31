
import { motion } from "framer-motion";
import "../assets/css/Hero.css";

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.18,
        },
    },
};

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: "easeOut",
        },
    },
};

function Hero() {
    return (
        <section className="hero" id="home" aria-labelledby="hero-title">
            <motion.div
                className="hero-content"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.span className="hero-badge" variants={fadeUp}>
                    <span className="status-dot" aria-hidden="true"></span>
                    MERN STACK DEVELOPER
                </motion.span>

                <motion.h1 id="hero-title" variants={fadeUp}>
                    MERN Stack Developer
                    <br />
                    building digital
                    <br />
                    <span>experiences that matter.</span>
                </motion.h1>

                <motion.p className="hero-description" variants={fadeUp}>
                    Hi, I'm Mitesh. A Full Stack Developer passionate about
                    building modern, responsive, and scalable web applications
                    using the MERN stack.
                </motion.p>

                <motion.div className="hero-buttons" variants={fadeUp}>
                    <a
                        href="#projects"
                        className="btn-primary"
                        aria-label="Explore my featured projects"
                    >
                        View Projects <span aria-hidden="true">↗</span>
                    </a>

                    <a
                        href="http://localhost:5000/api/resume/download"
                        className="btn-secondary"
                        aria-label="Download my resume as a PDF"
                    >
                        Download Resume <span aria-hidden="true">↓</span>
                    </a>
                </motion.div>

                <motion.div className="hero-footer" variants={fadeUp}>
                    <span>Based in Gujarat, India</span>
                    <span>Available for opportunities</span>
                </motion.div>
            </motion.div>

            <motion.div
                className="hero-visual"
                aria-hidden="true"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                    duration: 0.9,
                    delay: 0.4,
                    ease: "easeOut",
                }}
            >
                <div className="visual-glow"></div>

                <div className="developer-card">
                    <div className="card-top">
                        <div className="window-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <span className="card-label">developer.js</span>
                    </div>

                    <div className="code-content">
                        <p><span className="code-purple">const</span> developer = {"{"}</p>
                        <p className="code-indent">
                            name: <span className="code-green">"Mitesh"</span>,
                        </p>
                        <p className="code-indent">
                            role: <span className="code-green">"MERN Developer"</span>,
                        </p>
                        <p className="code-indent">
                            passion: <span className="code-green">"Building Web Apps"</span>,
                        </p>
                        <p className="code-indent">
                            learning: <span className="code-green">"Every Day"</span>
                        </p>
                        <p>{"};"}</p>

                        <br />

                        <p>
                            <span className="code-purple">console</span>.
                            <span className="code-blue">log</span>(
                        </p>
                        <p className="code-indent code-green">
                            "Let's build something great!"
                        </p>
                        <p>);</p>
                    </div>

                    <div className="card-bottom">
                        <span className="status-dot"></span>
                        <span>Ready to build</span>
                    </div>
                </div>

                <div className="floating-tag tag-top">
                    <span>⚡</span> React Developer
                </div>

                <div className="floating-tag tag-bottom">
                    <span>⌘</span> Node.js + MongoDB
                </div>
            </motion.div>
        </section>
    );
}

export default Hero;
