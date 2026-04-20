import './Nav.css'
import React, { useEffect, useRef, useState } from 'react'
const Nav = () => {
    const listRef = useRef(null)
    const [activeId, setActiveId] = useState('home')

    const handleMove = (event) => {
        const list = listRef.current
        if (!list) return
        const listRect = list.getBoundingClientRect()
        const x = event.clientX - listRect.left
        const items = list.querySelectorAll('li')
        let closestCenter = 0
        let closestWidth = 0
        let minDistance = Infinity

        items.forEach((item) => {
            const rect = item.getBoundingClientRect()
            const center = rect.left + rect.width / 2 - listRect.left
            const distance = Math.abs(x - center)
            if (distance < minDistance) {
                minDistance = distance
                closestCenter = center
                closestWidth = rect.width
            }
        })

        if (minDistance === Infinity) return

        list.dataset.hovering = '1'
        list.style.setProperty('--cursor-x', `${closestCenter}px`)
        list.style.setProperty('--cursor-w', `${closestWidth + 12}px`)
        list.style.setProperty('--cursor-active', '1')
    }

    const handleLeave = () => {
        const list = listRef.current
        if (!list) return
        list.dataset.hovering = ''
        const activeLink = list.querySelector(`a[href="#${activeId}"]`)
        if (!activeLink) {
            list.style.setProperty('--cursor-active', '0')
            return
        }
        const listRect = list.getBoundingClientRect()
        const itemRect = activeLink.closest('li').getBoundingClientRect()
        const center = itemRect.left + itemRect.width / 2 - listRect.left
        list.style.setProperty('--cursor-x', `${center}px`)
        list.style.setProperty('--cursor-w', `${itemRect.width + 12}px`)
        list.style.setProperty('--cursor-active', '1')
    }

    useEffect(() => {
        const sections = document.querySelectorAll('main .section')
        if (!sections.length) return undefined

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
                if (visible?.target?.id) {
                    setActiveId(visible.target.id)
                }
            },
            { root: null, rootMargin: '-40% 0px -40% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
        )

        sections.forEach((section) => observer.observe(section))
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        const list = listRef.current
        if (!list) return
        const activeLink = list.querySelector(`a[href="#${activeId}"]`)
        if (!activeLink) return
        const listRect = list.getBoundingClientRect()
        const itemRect = activeLink.closest('li').getBoundingClientRect()
        const center = itemRect.left + itemRect.width / 2 - listRect.left
        list.style.setProperty('--active-x', `${center}px`)
        list.style.setProperty('--active-w', `${itemRect.width + 12}px`)
        if (!list.dataset.hovering) {
            list.style.setProperty('--cursor-x', `${center}px`)
            list.style.setProperty('--cursor-w', `${itemRect.width + 12}px`)
            list.style.setProperty('--cursor-active', '1')
        }
    }, [activeId])

    return (
        <nav className='container'>
            <ul ref={listRef} onMouseMove={handleMove} onMouseLeave={handleLeave}>
                <li className={activeId === 'home' ? 'is-current' : ''}><a href="#home">Home</a></li>
                <li className={activeId === 'skills' ? 'is-current' : ''}><a href="#skills">Skills</a></li>
                <li className={activeId === 'projects' ? 'is-current' : ''}><a href="#projects">Projects</a></li>
                <li className={activeId === 'resume' ? 'is-current' : ''}><a href="#resume">Resume</a></li>
                <li className={activeId === 'contact' ? 'is-current' : ''}><a href="#contact" className="btn">Contact</a></li>
            </ul>
        </nav>
    )
}

export default Nav
