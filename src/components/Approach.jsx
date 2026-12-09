function Approach() {
    const principles = [
        ["Understand the problem", "Translate requirements into clear application workflows and identify the needs the software must address."],
        ["Architect the solution", "Plan component structures, application responsibilities, API interactions, and database relationships before implementation."],
        ["Build with purpose", "Develop responsive interfaces, reusable components, and backend functionality that work together."],
        ["Test and debug", "Investigate errors, validate application behaviour, and improve reliability across frontend, backend, and database layers."],
        ["Deploy and maintain", "Configure deployments, manage environment variables, monitor application behaviour, and address issues as they arise."],
        ["Learn continuously", "Use documentation, technical exploration, feedback, and hands-on projects to improve engineering skills."]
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
