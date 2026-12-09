function WhatIBring() {
    const whatIBring = [
        {
            id: 1,
            title: "Full-stack implementation",
            description: "I work across React interfaces, Express APIs, and PostgreSQL databases to build connected application features from the frontend to the backend."
        },
        {
            id: 2,
            title: "Practical problem-solving",
            description: "I break application requirements into manageable tasks, investigate bugs across different layers, and implement solutions that address the underlying issue."
        },
        {
            id: 3,
            title: "Collaborative growth",
            description: "I use documentation, feedback, version control, and AI-assisted development tools to improve implementation quality and work effectively within evolving development workflows."
        },
    ]

    return (
        <section className="section-shell what-i-bring-section">
            <div className="section-heading">
                <p className="section-label">Contribution</p>
                <h2>What I Bring to a Development Team</h2>
            </div>
            <div className="principles-grid">
                    {whatIBring.map((contribution) => (
                        <article key={contribution.id}>
                            <h3>{contribution.title}</h3>
                            <p>{contribution.description}</p>
                        </article>
                    ))}
            </div>
        </section>
    );
}

export default WhatIBring;
