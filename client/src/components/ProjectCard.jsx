
import { motion } from "framer-motion";

function ProjectCard({ project }) {
    const {
        title,
        description,
        image,
        technologies,
        status,
        github,
        liveUrl,
    } = project;

    return (
        <motion.article
            className="project-card"
            whileHover={{
                y: -6,
                transition: { duration: 0.25 },
            }}
        >
            {/* Project Image */}
            <div className="project-image">
                {image ? (
                    <img
                        src={image}
                        alt={`${title} project screenshot`}
                        loading="lazy"
                        decoding="async"
                        width="600"
                        height="230"
                    />
                ) : (
                    <div
                        className="project-image-placeholder"
                        role="img"
                        aria-label={`${title} project preview unavailable`}
                    >
                        <span>{title}</span>
                    </div>
                )}

                {status && (
                    <span className="project-status">
                        {status}
                    </span>
                )}
            </div>

            {/* Project Details */}
            <div className="project-content">
                <h3>{title}</h3>

                <p className="project-description">
                    {description}
                </p>

                {/* Technologies */}
                {technologies?.length > 0 && (
                    <div
                        className="project-technologies"
                        role="group"
                        aria-label={`${title} technologies`}
                    >
                        {technologies.map((technology) => (
                            <span key={technology}>
                                {technology}
                            </span>
                        ))}
                    </div>
                )}

                {/* Project Links */}
                <div className="project-links">
                    {github && (
                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${title} source code on GitHub (opens in a new tab)`}
                        >
                            GitHub <span aria-hidden="true">↗</span>
                        </a>
                    )}

                    {liveUrl && (
                        <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${title} live demo (opens in a new tab)`}
                        >
                            Live Demo <span aria-hidden="true">↗</span>
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
}

export default ProjectCard;
