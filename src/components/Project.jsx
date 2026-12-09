import { useCallback, useRef, useState } from "react";
import Card from "./Card";
import ProjectModal from "./ProjectModal";
import { projects } from "../index";

function Project() {
    const [selectedProject, setSelectedProject] = useState(null);
    const openerRef = useRef(null);
    const featuredOrder = ["TenTraq", "BookHive", "Kraft Konceptz LTD", "MyLux Gold Collection"];
    const featuredProjects = featuredOrder
        .map((title) => projects.find((project) => project.featured && project.title === title))
        .filter(Boolean);
    const secondaryProjects = projects.filter((project) => !project.featured);
    const openProject = useCallback((project, trigger) => {
        openerRef.current = trigger;
        setSelectedProject(project);
    }, []);
    const closeProject = useCallback(() => {
        setSelectedProject(null);
    }, []);

    return (
        <section id="project" className="section-shell">
            <div className="section-heading">
                <p className="section-label">Selected work</p>
                <h2>Projects built to solve practical problems.</h2>
                <p>A selection of web applications and digital products I've designed and developed, showcasing my experience across frontend interfaces, backend services, database integration, and application workflows. Explore each case study to understand the problem, my contribution, the technical decisions, and the implementation.</p>
            </div>
            <div className="featured-project-grid">
                {featuredProjects.map((project) => (
                    <Card key={project.id} project={project} onOpen={openProject} />
                ))}
            </div>

            <div className="secondary-projects">
                <h3>Other projects</h3>
                <div className="secondary-project-grid">
                    {secondaryProjects.map((project) => (
                        <Card key={project.id} project={project} onOpen={openProject} />
                    ))}
                </div>
            </div>

            <a href="https://github.com/Dopetwist" target="_blank" rel="noopener noreferrer" className="text-link">
                View more on GitHub
            </a>
            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={closeProject}
                    openerRef={openerRef}
                />
            )}
        </section>
    )
}

export default Project;