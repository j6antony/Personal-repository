import React from 'react'
import Nav from './components/Nav'
import Home from './components/Home'
const App = () => {
    return (
        <div>
            <Nav/>
            <main className="page">
                <section id="home" className="section">
                    <Home/>
                </section>
                <section id="skills" className="section">
                    <h2>Skills</h2>
                </section>
                <section id="projects" className="section">
                    <h2>Projects</h2>
                </section>
                <section id="resume" className="section">
                    <h2>Resume</h2>
                </section>
                <section id="contact" className="section">
                    <h2>Contact</h2>
                </section>
            </main>
        </div>
    )
}
export default App
