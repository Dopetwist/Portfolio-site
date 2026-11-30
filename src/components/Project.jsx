import { useState } from "react";
import Card from "./Card";
import ProjectModal from "./ProjectModal";
import { projects } from "../index";

function Project() {
    const [selectedProject, setSelectedProject] = useState(null);
    const featuredProjects = projects.filter((project) => project.featured);
    const secondaryProjects = projects.filter((project) => !project.featured);

    return (
        <section id="project" className="section-shell">
            <div className="section-heading">
                <p className="section-label">Selected work</p>
                <h2>Featured projects</h2>
                <p>Full-stack applications and websites built around practical user needs.</p>
            </div>
            <div className="featured-project-grid">
                {featuredProjects.map((project) => (
                    <Card key={project.id} project={project} onOpen={setSelectedProject} />
                ))}
            </div>

            <div className="secondary-projects">
                <h3>Other projects</h3>
                <div className="secondary-project-grid">
                    {secondaryProjects.map((project) => (
                        <Card key={project.id} project={project} onOpen={setSelectedProject} />
                    ))}
                </div>
            </div>

            <a href="https://github.com/Dopetwist" target="_blank" rel="noopener noreferrer" className="text-link">
                View more on GitHub
            </a>
            {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
        </section>
    )
}

export default Project;