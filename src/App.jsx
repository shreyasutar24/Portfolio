import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Home from './Home.jsx';
import About from './About.jsx';
import Skills from './Skills.jsx';
import Projects from './Projects.jsx';
import Contact from './Contact.jsx';
import './App.css';

function MainPage() {
    return (
        <main>
            <section id="home"><Home /></section>
            <section id="skills"><Skills /></section>
            <section id="projects"><Projects /></section>
            <section id="contact"><Contact /></section>
        </main>
    );
}

function App() {
    return (
        <div className="app">
            <Navbar />
            <Routes>
                <Route path="/" element={<MainPage />} />
                <Route path="/about" element={<main><About /></main>} />
            </Routes>
        </div>
    );
}

export default App;