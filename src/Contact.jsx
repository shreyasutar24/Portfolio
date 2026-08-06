import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa'
import React from 'react';
import './Contact.css';

function Contact() {
    return (
        <div className="contact">
            <div className="container contact__grid">

                {/* LEFT SIDE */}
                <div className="contact__left">
                    <div className="contact__header">
                        <span className="section-label">Get In Touch</span>
                        <h2 className="section-title">Let's work<br />together</h2>
                        <p className="contact__sub">
                            Passionate about building impactful web applications. Let's create something amazing together.
                        </p>
                    </div>

                    <div className="contact__divider" />

                    <ul className="contact__info">
                        <li>
                            <span><FaEnvelope size={16} color="#7C3AED" /> Email</span>
                            <a href="mailto:shreyasutar2408@gmail.com">shreyasutar2408@gmail.com</a>
                        </li>
                        <li>
                            <span><FaLinkedin size={16} color="#0A66C2" /> LinkedIn</span>
                            <a href="https://www.linkedin.com/in/shreya-sutar24"
                                target="_blank" rel="noreferrer">
                                linkedin.com/in/shreya-sutar24
                            </a>
                        </li>
                        <li>
                            <span><FaGithub size={16} color="#181717" /> GitHub</span>
                            <a href="https://github.com/shreyasutar24"
                                target="_blank" rel="noreferrer">
                                github.com/shreyasutar24
                            </a>
                        </li>
                    </ul>

                    <div className="contact__divider" />

                    <div className="contact__buttons">
                        <a href="https://mail.google.com/mail/?view=cm&to=shreyasutar2408@gmail.com"
                            target="_blank" rel="noreferrer"
                            className="btn btn--primary">
                            Send Email
                        </a>
                        <a href="https://www.linkedin.com/in/shreya-sutar24"
                            target="_blank" rel="noreferrer"
                            className="btn btn--ghost">
                            LinkedIn
                        </a>
                        <a href="https://github.com/shreyasutar24"
                            target="_blank" rel="noreferrer"
                            className="btn btn--ghost">
                            GitHub
                        </a>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="contact__right">
                    <div className="contact__card">
                        <div className="contact__available">
                            <span className="contact__dot" />
                            Available for work
                        </div>

                        <p className="contact__open-label">Open to:</p>
                        <div className="contact__tags">
                            <span className="contact__tag">Fresher roles</span>
                            <span className="contact__tag">Full-time jobs</span>
                            <span className="contact__tag">Internships</span>
                        </div>

                        <div className="contact__divider" />

                        <blockquote className="contact__quote">
                            "I am eager to contribute, learn, and grow as a full stack developer in a collaborative team."
                        </blockquote>

                        <a href="/Shreya Sutar Final Resume.pdf" download className="btn btn--download">
                            ⬇ Download Resume
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Contact;