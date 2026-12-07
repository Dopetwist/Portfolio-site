function Approach() {
    const principles = [
        ["Understand the problem", "Translate user requirements into application workflows."],
        ["Architect the solution", "Plan the application structure, data flow, and component hierarchy."],
        ["Build", "Implement responsive interfaces and reliable backend functionality."],
        ["Test and debug", "Validate functionality, troubleshoot issues, and improve quality."],
        ["Deploy and maintain", "Ensure smooth deployment, monitor performance, and address user feedback."],
        ["Learn continuously", "Use project work and feedback to improve both technical and communication skills."]
    ];

    return (
        <section id="approach" className="section-shell approach-section">
            <div className="section-heading">
                <p className="section-label">Engineering approach</p>
                <h2>How I approach Software Development</h2>
            </div>
            <div className="principles-grid">
                {principles.map(([title, description], index) => (
                    <article key={title}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Approach;
