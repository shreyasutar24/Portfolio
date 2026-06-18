import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
    return (
        <div className="home">
            <div className="home__glow" aria-hidden="true" />

            {/* Hero */}
            <div className="container home__content">
                <p className="home__greeting">Hi, I'm</p>
                <h1 className="home__name">Shreya</h1>
                <h2 className="home__title">
                    Full Stack <span className="home__title-accent">Developer</span>
                </h2>
                <p className="home__bio">
                    I build fast, accessible, and visually sharp web applications.
                    Focused on clean code and seamless user experiences.
                </p>
                <div className="home__actions">
                    <Link to="/about" className="btn btn--primary">About Me</Link>
                    <a href="#contact" className="btn btn--ghost">Get in Touch</a>
                </div>
            </div>



        </div>
    );
}

export default Home;