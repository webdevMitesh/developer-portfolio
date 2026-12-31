
import { motion } from "framer-motion";
import "../assets/css/About.css";

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 35,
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

const statsContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

function About() {
    return (
        <section
            className="about section-padding"
            id="about"
            aria-labelledby="about-title"
        >
            <motion.div
                className="section-heading"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={{
                    hidden: {},
                    visible: {
                        transition: {
                            staggerChildren: 0.18,
                        },
                    },
                }}
            >
                <motion.span
                    className="section-label"
                    variants={fadeUp}
                >
                    GET TO KNOW ME
                </motion.span>

                <motion.h2 id="about-title" variants={fadeUp}>
                    About Me — <span>Turning ideas into digital reality.</span>
                </motion.h2>

                <motion.p variants={fadeUp}>
                    A little about my journey, passion, and the developer
                    I'm becoming.
                </motion.p>
            </motion.div>

            <div className="about-content">
                <motion.div
                    className="about-text"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.15,
                            },
                        },
                    }}
                >
                    <motion.h3 variants={fadeUp}>
                        Hi, I'm Mitesh <span aria-hidden="true">👋</span>
                    </motion.h3>

                    <motion.p variants={fadeUp}>
                        I'm a BCA graduate and MERN Stack Developer passionate
                        about building modern, user-friendly web applications.
                    </motion.p>

                    <motion.p variants={fadeUp}>
                        My journey started with learning the fundamentals of
                        web development, and gradually grew into building
                        full-stack projects using React, Node.js, Express,
                        and MongoDB.
                    </motion.p>

                    <motion.p variants={fadeUp}>
                        I enjoy solving problems, exploring new technologies,
                        and turning ideas into practical applications.
                        I'm continuously improving my skills and looking
                        forward to contributing to real-world development teams.
                    </motion.p>

                    <motion.a
                        href="#projects"
                        className="about-link"
                        variants={fadeUp}
                        whileHover={{ x: 6 }}
                        transition={{ duration: 0.2 }}
                    >
                        Explore my work <span aria-hidden="true">↗</span>
                    </motion.a>
                </motion.div>

                <motion.div
                    className="about-stats"
                    variants={statsContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.div
                        className="stat-card"
                        variants={fadeUp}
                        whileHover={{ y: -8, scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                    >
                        <span className="stat-number">MERN</span>
                        <span className="stat-title">Full Stack Development</span>
                        <p>Frontend + Backend</p>
                    </motion.div>

                    <motion.div
                        className="stat-card"
                        variants={fadeUp}
                        whileHover={{ y: -8, scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                    >
                        <span className="stat-number">BCA</span>
                        <span className="stat-title">Education</span>
                        <p>Computer Applications</p>
                    </motion.div>

                    <motion.div
                        className="stat-card"
                        variants={fadeUp}
                        whileHover={{ y: -8, scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                    >
                        <span className="stat-number">∞</span>
                        <span className="stat-title">Learning Mindset</span>
                        <p>Always improving</p>
                    </motion.div>

                    <motion.div
                        className="stat-card"
                        variants={fadeUp}
                        whileHover={{ y: -8, scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                    >
                        <span className="stat-number">Code</span>
                        <span className="stat-title">My Passion</span>
                        <p>Build. Learn. Improve.</p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

export default About;
