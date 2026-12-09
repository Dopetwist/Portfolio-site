import { useEffect, useRef, useState } from "react";
import { HashLink } from "react-router-hash-link";
import ThemeMode from "./ThemeMode";
import Icons from "./Icons";

function Nav({ lightTheme, setLightTheme }) {
    const [ isOpen, setIsOpen ] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const toggleRef = useRef(null);
    const menuRef = useRef(null);
    const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 980px)").matches);

    useEffect(() => {
        const media = window.matchMedia("(max-width: 980px)");
        const update = () => {
            setIsMobile(media.matches);
            if (!media.matches) setIsOpen(false);
        };
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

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
            if (event.key === "Escape" && isOpen) {
                setIsOpen(false);
                toggleRef.current?.focus();
            }
        };
        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, [isOpen]);

    useEffect(() => {
        if (!isMobile) return undefined;
        const previousOverflow = document.body.style.overflow;
        const previousInert = [
            document.querySelector(".main-content"),
            document.getElementById("footer"),
            document.getElementById("back-to-top")
        ].filter(Boolean).map((element) => element.inert);
        if (isOpen) {
            document.body.style.overflow = "hidden";
            [document.querySelector(".main-content"), document.getElementById("footer"), document.getElementById("back-to-top")]
                .filter(Boolean).forEach((element) => { element.inert = true; });
        }
        menuRef.current?.toggleAttribute("inert", !isOpen);
        return () => {
            document.body.style.overflow = previousOverflow;
            [document.querySelector(".main-content"), document.getElementById("footer"), document.getElementById("back-to-top")]
                .filter(Boolean).forEach((element, index) => { element.inert = previousInert[index]; });
        };
    }, [isOpen, isMobile]);

    const links = [
        ["home", "Home"], ["about", "About"], ["skill", "Skills"],
        ["project", "Projects"], ["experience", "Experience"], ["contact", "Contact"]
    ];

    return (
        <nav className="navbar">
            <div ref={menuRef} className={`nav-links ${isOpen ? "show" : ""}`} id="navlink-box" inert={isMobile && !isOpen ? true : undefined}>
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
                ref={toggleRef}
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