function WhatIBring() {
    const whatIBring = [
        {
            id: 1,
            title: "Full-stack implementation",
            description: "Working across frontend interfaces, backend APIs, and database integration."
        },
        {
            id: 2,
            title: "Practical problem-solving",
            description: "Breaking down application requirements and debugging issues across different layers."
        },
        {
            id: 3,
            title: "Continuous improvement",
            description: "Learning through hands-on development, feedback, and technical exploration."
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
