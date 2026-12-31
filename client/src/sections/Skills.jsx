
import { motion } from "framer-motion";
import "../assets/css/Skills.css";

const skillGroups = [
    {
        title: "Frontend Development",
        icon: "◈",
        skills: ["HTML5", "CSS3", "JavaScript", "React", "React Router", "Axios"],
    },
    {
        title: "Backend Development",
        icon: "⌘",
        skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Socket.IO"],
    },
    {
        title: "Database",
        icon: "◉",
        skills: ["MongoDB", "Mongoose"],
    },
    {
        title: "Tools & Workflow",
        icon: "⚙",
        skills: ["Git", "GitHub", "VS Code", "Postman", "npm"],
    },
];

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 30,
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

const gridVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

function Skills() {
    return (
        <section
            className="skills section-padding"
            id="skills"
            aria-labelledby="skills-title"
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
                            staggerChildren: 0.15,
                        },
                    },
                }}
            >
                <motion.span className="section-label" variants={fadeUp}>
                    MY TECH STACK
                </motion.span>

                <motion.h2 id="skills-title" variants={fadeUp}>
                    My Technical Skills — <span>Technologies I work with.</span>
                </motion.h2>

                <motion.p variants={fadeUp}>
                    Tools and technologies I'm learning and using to create
                    modern full-stack web applications.
                </motion.p>
            </motion.div>

            <motion.div
                className="skills-grid"
                variants={gridVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                {skillGroups.map((group) => (
                    <motion.div
                        className="skill-card"
                        key={group.title}
                        variants={fadeUp}
                        whileHover={{
                            y: -8,
                            transition: { duration: 0.2 },
                        }}
                    >
                        <div className="skill-card-header">
                            <span
                                className="skill-icon"
                                aria-hidden="true"
                            >
                                {group.icon}
                            </span>

                            <h3>{group.title}</h3>
                        </div>

                        <div className="skill-list">
                            {group.skills.map((skill, index) => (
                                <motion.span
                                    className="skill-tag"
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.3,
                                        delay: index * 0.06,
                                    }}
                                    whileHover={{
                                        scale: 1.08,
                                        y: -2,
                                    }}
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

export default Skills;
