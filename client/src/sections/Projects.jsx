
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../services/api";
import ProjectCard from "../components/ProjectCard";
import "../assets/css/Project.css";

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 35,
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
            staggerChildren: 0.2,
        },
    },
};

function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await api.get("/github/projects/featured");

                setProjects(response.data.data || []);
            } catch (err) {
                console.error("Failed to fetch projects:", err);
                setError("Unable to load projects. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    return (
        <section
            className="projects section-padding"
            id="projects"
            aria-labelledby="projects-title"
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
                    MY WORK
                </motion.span>

                <motion.h2 id="projects-title" variants={fadeUp}>
                    My <span>Featured Projects.</span>
                </motion.h2>

                <motion.p variants={fadeUp}>
                    A selection of projects I've built while learning
                    and developing my full-stack skills.
                </motion.p>
            </motion.div>

            {loading && (
                <motion.p
                    className="projects-message"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    role="status"
                    aria-live="polite"
                >
                    Loading projects...
                </motion.p>
            )}

            {error && (
                <motion.p
                    className="projects-message projects-error"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    role="alert"
                >
                    {error}
                </motion.p>
            )}

            {!loading && !error && projects.length === 0 && (
                <motion.p
                    className="projects-message"
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                >
                    No projects available right now.
                </motion.p>
            )}

            {!loading && !error && projects.length > 0 && (
                <motion.div
                    className="projects-grid"
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project.repoName}
                            variants={fadeUp}
                            whileHover={{
                                y: -8,
                                transition: { duration: 0.25 },
                            }}
                        >
                            <ProjectCard project={project} />
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </section>
    );
}

export default Projects;
