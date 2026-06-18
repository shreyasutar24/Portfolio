import {
    FaReact, FaJava,
    FaHtml5, FaCss3Alt,
    FaGitAlt, FaGithub
} from 'react-icons/fa'
import {
    SiAngular, SiJavascript, SiSpringboot,
    SiHibernate, SiMysql, SiFigma,
    SiCanva, SiPostman
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { TbApi } from 'react-icons/tb'
import { SiEclipseide } from 'react-icons/si'
import { FaServer } from 'react-icons/fa'
import React from 'react';

import './Skills.css';

const skillGroups = [
    {
        category: 'Frontend',
        skills: [
            { name: 'React', icon: <FaReact color="#61DAFB" size={20} /> },
            { name: 'Angular', icon: <SiAngular color="#DD0031" size={20} /> },
            { name: 'JavaScript (ES6+)', icon: <SiJavascript color="#F7DF1E" size={20} /> },
            { name: 'HTML5', icon: <FaHtml5 color="#E34F26" size={20} /> },
            { name: 'CSS3 / Sass', icon: <FaCss3Alt color="#1572B6" size={20} /> },
        ],
    },
    {
        category: 'Backend',
        skills: [
            { name: 'Spring Boot', icon: <SiSpringboot color="#6DB33F" size={20} /> },
            { name: 'JSP', icon: <SiEclipseide color="#2C2255" size={20} /> },
            { name: 'Servlet', icon: <FaServer color="#555555" size={20} /> },
            { name: 'Hibernate', icon: <SiHibernate color="#59666C" size={20} /> },
            { name: 'REST APIs', icon: <TbApi color="#555555" size={20} /> },
            { name: 'SQL', icon: <SiMysql color="#4479A1" size={20} /> },
        ],
    },
    {
        category: 'Tools & Workflow',
        skills: [
            { name: 'Git & GitHub', icon: <FaGitAlt color="#F05032" size={20} /> },
            { name: 'VS Code', icon: <VscVscode color="#007ACC" size={20} /> },
            { name: 'Figma', icon: <SiFigma color="#F24E1E" size={20} /> },
            { name: 'Canva', icon: <SiCanva color="#00C4CC" size={20} /> },
            { name: 'Postman', icon: <SiPostman color="#FF6C37" size={20} /> },
        ],
    },
];

function Skills() {
    return (
        <div className="skills" style={{ padding: 'var(--section-padding)' }}>
            <div className="container">
                <span className="section-label">What I Know</span>
                <h2 className="section-title skills__heading">Skills &amp; Tech Stack</h2>

                <div className="skills__grid">
                    {skillGroups.map(({ category, skills }) => (
                        <div key={category} className="skills__group">
                            <h3 className="skills__category">{category}</h3>
                            <ul className="skills__list">
                                {skills.map((skill) => (
                                    <li key={skill.name} className="skills__item">
                                        {skill.icon}
                                        {skill.name}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Skills;
