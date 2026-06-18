import React, { useState } from 'react';
import './Projects.css';

const projects = [
    {
        title: 'Student Management System',
        description:
            'Developed a full-stack Student Management web application using Spring Boot MVC architecture that allows administrators to add, view, Update and delete student records seamlessly. ',
        features: [
            '✅ Add new student records',
            '✅ View all students in a table',
            '✅ Delete student records',
            '✅ Form validation for inputs',
            '✅ MySQL database storage',
            '✅ Spring Boot MVC architecture',
            '✅ JSP pages for UI',
            '✅ Responsive design',
        ],
        tags: ['Java', 'Spring Boot', 'JSP', 'MySQL'],
    },
    {
        title: 'EmpTrack — Employee Management Portal',
        description:
            'A full-stack Employee Management Portal built for a mid-size organization to streamline HR operations. Developed using Angular for a dynamic frontend and Spring Boot REST API for robust backend services. The system enables HR administrators to manage complete employee lifecycle with real-time data updates and secure MySQL database storage. All REST APIs were designed, developed and tested using Postman ensuring reliable communication between frontend and backend.',
        features: [
            '✅ Add new employee with name, email, phone, department and salary details',
            '✅ View all employees in a clean organized table with search functionality',
            '✅ Update existing employee records with instant database sync',
            '✅ Delete employee records with confirmation prompt',
            '✅ Spring Boot REST API with GET, POST, PUT, DELETE endpoints',
            '✅ Angular frontend with reactive forms and data binding',
            '✅ MySQL database for secure and persistent data storage',
            '✅ Hibernate JPA for object relational database mapping',
            '✅ REST API testing and validation using Postman',
            '✅ CORS configuration for seamless frontend backend communication',
            '✅ Clean and responsive UI with error handling',
        ],
        tags: ['Angular', 'Spring Boot', 'REST API', 'MySQL', 'Postman'],
    },
    {
        title: 'Smart Healthcare Appointment Platform',
        description:
            'Smart Healthcare Appointment Platform is a full-stack clinical management solution that empowers healthcare institutions to manage patient appointments efficiently and securely. The application is architected with a Spring Boot REST backend secured by JWT and Spring Security, paired with a modular React.js frontend featuring role-based protected routing. Supporting Admin, Patient, and Guest roles with dedicated dashboards and workflows, the platform enables end-to-end appointment lifecycle management — from patient registration and secure login to booking, tracking, and administrative oversight — all wrapped in a clean, responsive, and modern user interface.',
        features: [
            '✅ Secure login and registration with token based authentication',
            '✅ Three role based access levels with dedicated dashboards',
            '✅ Patients can book, view and manage their appointments',
            '✅ Admins can oversee and control all users and appointments',
            '✅ Secure and scalable backend with protected API endpoints',
            '✅ Seamless communication between frontend and backend',
            '✅ Clean and responsive UI with role specific navigation',
            '✅ Persistent and secure database storage for all records',
        ],
        tags: ['React.js', 'Java ', 'Spring Boot', 'MySQL '],
    },

];

function Projects() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="projects" style={{ padding: 'var(--section-padding)' }}>
            <div className="container">
                <span className="section-label">My Work</span>
                <h2 className="section-title projects__heading">Featured Projects</h2>

                <div className="projects__list">
                    {projects.map((project, index) => (
                        <div key={project.title} className="project-item">
                            <button
                                className={`project-item__header ${openIndex === index ? 'project-item__header--open' : ''}`}
                                onClick={() => toggle(index)}
                            >
                                <span className="project-item__title">{project.title}</span>
                                <span className="project-item__arrow">
                                    {openIndex === index ? '▲' : '▼'}
                                </span>
                            </button>

                            {openIndex === index && (
                                <div className="project-item__body">
                                    <p className="project-item__desc">{project.description}</p>

                                    {project.features && (
                                        <>
                                            <p className="project-item__features-title">Key features of the project include:</p>
                                            <ul className="project-item__features">
                                                {project.features.map((f, i) => (
                                                    <li key={i}>{f}</li>
                                                ))}
                                            </ul>
                                        </>
                                    )}

                                    <div className="project-item__tags">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="project-item__tag">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Projects;