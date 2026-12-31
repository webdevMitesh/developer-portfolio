
import { useState } from "react";
import { motion } from "framer-motion";
import api from "../services/api";
import "../assets/css/Contact.css";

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

const slideLeft = {
    hidden: {
        opacity: 0,
        x: -40,
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.7,
            ease: "easeOut",
        },
    },
};

const slideRight = {
    hidden: {
        opacity: 0,
        x: 40,
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.7,
            ease: "easeOut",
        },
    },
};

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setSuccess("");
        setError("");

        try {
            const response = await api.post("/contact", formData);

            setSuccess(
                response.data.message || "Message sent successfully!"
            );

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            className="contact section-padding"
            id="contact"
            aria-labelledby="contact-title"
        >
            <motion.div
                className="section-heading"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={{
                    hidden: {},
                    visible: {
                        transition: { staggerChildren: 0.15 },
                    },
                }}
            >
                <motion.span className="section-label" variants={fadeUp}>
                    GET IN TOUCH
                </motion.span>

                <motion.h2
                    id="contact-title"
                    variants={fadeUp}
                >
                    Let's work <span>together.</span>
                </motion.h2>

                <motion.p variants={fadeUp}>
                    Have a project in mind or an opportunity to discuss?
                    I'd love to hear from you.
                </motion.p>
            </motion.div>

            <div className="contact-container">
                <motion.div
                    className="contact-info"
                    variants={slideLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <h3>Let's start a conversation.</h3>

                    <p>
                        I'm open to MERN stack developer opportunities,
                        collaborations and interesting projects.
                    </p>

                    <div className="contact-detail">
                        <span>Email</span>
                        <a href="mailto:miteshnadiyapara1@gmail.com">
                            miteshnadiyapara1@gmail.com
                        </a>
                    </div>

                    <div className="contact-detail">
                        <span>Location</span>
                        <p>Gujarat, India</p>
                    </div>

                    <div className="contact-detail">
                        <span>Availability</span>
                        <p>Open to opportunities</p>
                    </div>
                </motion.div>

                <motion.form
                    className="contact-form"
                    onSubmit={handleSubmit}
                    variants={slideRight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    aria-label="Contact form"
                >
                    <div className="contact-form-row">
                        <div className="form-group">
                            <label htmlFor="name">Your Name</label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                autoComplete="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Your Email</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                autoComplete="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="subject">Subject</label>
                        <input
                            id="subject"
                            type="text"
                            name="subject"
                            placeholder="What is this about?"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="Write your message here..."
                            rows="6"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {success && (
                        <motion.p
                            className="form-success"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            role="status"
                            aria-live="polite"
                        >
                            {success}
                        </motion.p>
                    )}

                    {error && (
                        <motion.p
                            className="form-error"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            role="alert"
                        >
                            {error}
                        </motion.p>
                    )}

                    <motion.button
                        type="submit"
                        className="contact-submit"
                        disabled={loading}
                        whileHover={{ scale: loading ? 1 : 1.03 }}
                        whileTap={{ scale: loading ? 1 : 0.97 }}
                        aria-busy={loading}
                    >
                        {loading ? "Sending..." : "Send Message →"}
                    </motion.button>
                </motion.form>
            </div>
        </section>
    );
}

export default Contact;
