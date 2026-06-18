import { FaJava, FaGraduationCap, FaTrophy, FaLaptopCode } from 'react-icons/fa'
import { SiGoogleanalytics } from 'react-icons/si'
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './About.css';

function About() {
    const navigate = useNavigate();

    const goToContact = (e) => {
        e.preventDefault();
        navigate('/');
        setTimeout(() => {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    return (
        <div className="about" style={{ padding: 'var(--section-padding)' }}>
            <div className="container about__grid">

                {/* LEFT: Text side */}
                <div className="about__text">
                    <span className="section-label">ABOUT ME</span>
                    <h2 className="section-title">A bit about<br />who I am</h2>

                    <p className="about__para">
                        I'm Shreya Sutar, a final-year B.Tech CSE
                        student and full-stack developer from Satara,
                        Maharashtra, passionate about building clean
                        and impactful web applications.
                    </p>
                    <p className="about__para">
                        As a final-year B.Tech student, I bring both academic
                        knowledge and hands-on development experience, with a
                        strong drive to grow and contribute to meaningful projects.
                    </p>

                    <ul className="about__meta">
                        <li><span>Location</span> Satara, Maharashtra</li>
                        <li><span>Role</span> Full Stack Developer</li>
                        <li><span>Open to</span> Fresher &amp; Full-time roles</li>
                    </ul>

                    <a href="#contact" className="btn btn--primary" onClick={goToContact}>Let's Talk</a>
                </div>

                {/* RIGHT: Education + Achievements */}
                <div className="about__right">

                    {/* Education */}
                    <div className="about__section-label">EDUCATION</div>
                    <div className="about__edu-card">
                        <div className="about__edu-icon">
                            <FaGraduationCap size={20} color="#7C3AED" />
                        </div>
                        <div className="about__edu-info">
                            <span className="about__edu-badge">BACHELOR'S DEGREE</span>
                            <p className="about__edu-title">B.Tech — Computer Science</p>
                            <p className="about__edu-college">YSPM's Yashoda Technical Campus, Satara</p>
                            <p className="about__edu-year">🗓 2022 – 2026</p>
                        </div>
                    </div>

                    {/* Achievements & Certifications */}
                    <div className="about__section-label" style={{ marginTop: '28px' }}>ACHIEVEMENTS &amp; CERTIFICATIONS</div>
                    <div className="about__achieve-grid">

                        {/* Card 1 - Java Full Stack */}
                        <div className="about__achieve-card">
                            <div className="about__achieve-icon">
                                <FaJava size={20} color="#007396" />
                            </div>
                            <p className="about__achieve-title">Java Full Stack</p>
                            <p className="about__achieve-sub">Certification Course</p>
                        </div>

                        {/* Card 2 - Project Exhibition */}
                        <div className="about__achieve-card">
                            <div className="about__achieve-icon" style={{ background: '#EDE9FE' }}>
                                <FaTrophy size={20} color="#7C3AED" />
                            </div>
                            <p className="about__achieve-title">Project Exhibition</p>
                            <p className="about__achieve-sub">Competition — College</p>
                        </div>

                        {/* Card 3 - Data Analytics */}
                        <div className="about__achieve-card">
                            <div className="about__achieve-icon achieve-icon--data">
                                <SiGoogleanalytics size={20} color="#F9AB00" />
                            </div>
                            <p className="about__achieve-title">Data Analytics</p>
                            <p className="about__achieve-sub">Internship – Paarsh Infotech</p>
                        </div>

                        {/* Card 4 - Full Stack Developer */}
                        <div className="about__achieve-card">
                            <div className="about__achieve-icon" style={{ background: '#E0F2FE' }}>
                                <FaLaptopCode size={20} color="#0284C7" />
                            </div>
                            <p className="about__achieve-title">Full Stack Developer</p>
                            <p className="about__achieve-sub">Open to Fresher & Full-time roles</p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;