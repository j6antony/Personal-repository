import './Home.css'
import React, { useEffect, useState } from 'react'
import mePhoto from '../assets/IMG_4249.jpg'
import archLogo from '../assets/arch logo.png'
const Home = () => {
    const phrases = [
        { text: 'Honours Mathematics student'},
        { text:'bug developer'},
        { text: ' Arch User', logo: archLogo},
    ]
    const [phraseIndex, setPhraseIndex] = useState(0)
    const currentPhrase = phrases[phraseIndex]

    useEffect(() => {
        const intervalId = window.setInterval(() => {
            setPhraseIndex((index) => (index + 1) % phrases.length)
        }, 2500)
        return () => window.clearInterval(intervalId)
    }, [phrases.length])

    return (
        <section className="home">
            <div className="hero-photo-frame">
                
                <img src={mePhoto} alt="Johan Antony" className="hero-photo" />
            </div>
            <div className="hero-text">
                <h1>Johan Antony</h1>
                <h2 className="hero-rotator">
                    <span key={phraseIndex} className="hero-rotating">
                        {currentPhrase.logo && <img src={currentPhrase.logo} alt="" className="hero-rotating-logo" />}
                        {currentPhrase.text}
                    </span>
                </h2>
                <h3>I am currently a honours mathematics student at the university of waterloo with a great passion for learning. I started programming since I was 9 and I have worked numerous different projects through which is i have gathered many skills.</h3>

            </div>
        </section>
    )
}
export default Home
