import { ExternalLink, Github } from "lucide-react";

function Card({ project, onOpen }) {
    return (
        <article className="project-card">
            <figure className="project-card-image">
                <img src={project.img} alt={`${project.title} project preview`} loading="lazy" />
            </figure>
            <div className="project-card-content">
                {project.featured && <p className="project-card-label">Featured project</p>}
                <h3>{project.title}</h3>
                {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
                <p className="project-description">{project.description}</p>
                <ul className="project-tags" aria-label="Technologies used">
                    {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <div className="project-card-actions">
                    <button type="button" className="button button-primary" onClick={(event) => onOpen(project, event.currentTarget)}>
                        View Case Study
                    </button>
                    {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label={`View ${project.title} live project`}>
                            <ExternalLink size={18} />
                        </a>
                    )}
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label={`View ${project.title} source code`}>
                            <Github size={18} />
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}

export default Card;