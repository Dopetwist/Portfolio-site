function Approach() {
    const principles = [
        ["Understand the problem", "Start with the user workflow and the information the application needs."],
        ["Keep code organized", "Use clear components, routes, and data structures so changes remain manageable."],
        ["Design for use", "Build responsive layouts, keyboard-friendly interactions, and readable states."],
        ["Build reliable data flows", "Use structured APIs and database queries for application data."],
        ["Test and debug", "Check the implementation, trace failures, and improve edge cases before deployment."],
        ["Learn continuously", "Use project work and feedback to improve both technical and communication skills."]
    ];

    return (
        <section id="approach" className="section-shell approach-section">
            <div className="section-heading">
                <p className="section-label">Engineering approach</p>
                <h2>How I approach development</h2>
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
