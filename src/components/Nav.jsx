import { useEffect, useState } from "react";
import { HashLink } from "react-router-hash-link";
import ThemeMode from "./ThemeMode";
import Icons from "./Icons";

function Nav({ lightTheme, setLightTheme }) {
    const [ isOpen, setIsOpen ] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const sections = ["home", "about", "skill", "project", "experience", "approach", "contact"];
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActiveSection(entry.target.id);
            });
        }, { rootMargin: "-35% 0px -55%", threshold: 0 });
        sections.forEach((id) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, []);

    const links = [
        ["home", "Home"], ["about", "About"], ["skill", "Skills"],
        ["project", "Projects"], ["experience", "Experience"], ["contact", "Contact"]
    ];

    return (
        <nav className="navbar">
            <div className={`nav-links ${isOpen ? "show" : ""}`} id="navlink-box">
                {links.map(([id, label]) => (
                    <HashLink
                        smooth
                        to={`/#${id}`}
                        key={id}
                        className={activeSection === id ? "active" : ""}
                        aria-current={activeSection === id ? "page" : undefined}
                        onClick={() => setIsOpen(false)}
                    >
                        {label}
                    </HashLink>
                ))}
            </div>

            <ThemeMode
                lightTheme={lightTheme} 
                setLightTheme={setLightTheme}
            />
            
            <button
                type="button"
                id="menu-icon"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-controls="navlink-box"
                aria-label={isOpen ? "Close navigation" : "Open navigation"}
            >
                { isOpen ? 
                    <Icons.X className="inner-icon"/> 
                    : <Icons.TextAlignJustify className="inner-icon" /> 
                }

            </button>

        </nav>
    )
}

export default Nav;