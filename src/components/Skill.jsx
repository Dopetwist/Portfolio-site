function Skill() {
    const expertise = [
        ["Frontend Development", "React.js, JavaScript, HTML5, CSS3, Bootstrap, Vite", "I build responsive interfaces, reusable components, forms, navigation, and accessible user interactions."],
        ["Backend Development", "Node.js, Express.js, REST API development", "I implement application routes and server-side workflows that support authentication, CRUD operations, and data exchange."],
        ["Database Management", "PostgreSQL, relational database design, SQL queries", "I structure related application data, write queries, and connect database records to React or server-rendered interfaces."],
        ["Development Tools and Workflow", "Git, GitHub, VS Code, Postman", "I use version control and API tools to organize changes, test endpoints, and debug application behavior."],
        ["Deployment and Hosting", "Vercel, Render", "I prepare frontend and full-stack projects for deployment and work through environment and build configuration."]
    ];

    return (
        <section id="skill" className="section-shell expertise-section">
            <div className="section-heading">
                <p className="section-label">Technical expertise</p>
                <h2>Capabilities across the application stack.</h2>
                <p>The technologies I use to design interfaces, build APIs, and work with application data.</p>
            </div>
            <div className="expertise-grid">
                {expertise.map(([title, technologies, description]) => (
                    <article className="expertise-card" key={title}>
                        <h3>{title}</h3>
                        <p className="expertise-tech">{technologies}</p>
                        <p>{description}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Skill;