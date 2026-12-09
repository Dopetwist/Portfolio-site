import { useEffect, useRef } from "react";
import { ExternalLink, Github, X } from "lucide-react";

function ProjectModal({ project, onClose }) {
    const closeRef = useRef(null);

    useEffect(() => {
        if (!project) return undefined;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [project, onClose]);

    if (!project) return null;

    const { caseStudy } = project;
    const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const titleId = `case-study-title-${project.id}`;
    const sections = [
        ["Project Overview", caseStudy.overview],
        ["The Problem", caseStudy.problem],
        ["Project Goals", caseStudy.goals],
        ["My Role and Contribution", caseStudy.role],
        ["The Solution", caseStudy.solution],
        ["Key Features and Functionality", caseStudy.features],
        ["Technical Stack", caseStudy.stack],
        ["Implementation and Engineering Decisions", caseStudy.decisions],
        ["Challenges and How They Were Addressed", caseStudy.challenges],
        ["Results or Project Outcomes", caseStudy.outcome]
    ];

    return (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
        }}>
            <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
                <div className="modal-header">
                    <div>
                        <p className="modal-kicker">Case study</p>
                        <h2 id={titleId}>{project.title}</h2>
                        {project.subtitle && <p className="modal-subtitle">{project.subtitle}</p>}
                    </div>
                    <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label={`Close ${project.title} case study`}>
                        <X size={22} />
                    </button>
                </div>

                <div className="modal-content">
                    <div className="project-preview">
                        <figure>
                            <img src={project.img} alt={`${project.title} project preview`} loading="lazy" />
                        </figure>
                    </div>

                    {sections.map(([title, content]) => {
                        const headingId = `case-study-${project.id}-${slugify(title)}`;
                        return (
                        <section className="case-study-section" key={title} aria-labelledby={headingId}>
                            <h3 id={headingId}>{title}</h3>
                            {Array.isArray(content) ? (
                                <ul>{content.map((item) => <li key={item}>{item}</li>)}</ul>
                            ) : (
                                <p>{content}</p>
                            )}
                        </section>
                        );
                    })}

                    <section className="case-study-section case-study-links" aria-labelledby={`case-study-${project.id}-links`}>
                        <h3 id={`case-study-${project.id}-links`}>Live Project and Source Code</h3>
                        <div className="modal-actions">
                            {project.live && (
                                <a href={project.live} target="_blank" rel="noopener noreferrer" className="button button-primary">
                                    Live project <ExternalLink size={18} />
                                </a>
                            )}
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noopener noreferrer" className="button button-secondary">
                                    Source code <Github size={18} />
                                </a>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default ProjectModal;
