function About() {
    return (
        <section id="about" className="section-shell about-section">
            <div className="section-heading">
                <p className="section-label">About Me</p>
                <h2>Who I am.</h2>
                <p>Building with purpose, learning through experience.</p>
            </div>
            <div className="about-layout">
                <div className="about-copy">
                    <p>I am a Full-Stack Software Developer with a practical interest in building web applications that solve everyday problems. I work across frontend development, backend engineering, and database integration, using technologies such as React.js, JavaScript, Node.js, Express.js, and PostgreSQL.</p>
                    <p>My development experience comes from building and improving independent projects, including TenTraq, a tenant and property management application, and BookHive, a full-stack reading and note-taking platform. These projects have given me hands-on experience with authentication, REST APIs, relational databases, CRUD operations, third-party integrations, and responsive user interfaces.</p>
                    <p>I enjoy understanding how an application works beyond what users see on the screen. Whether I am designing a component, implementing an API endpoint, structuring database relationships, or investigating a bug, I approach development with curiosity, attention to detail, and a willingness to keep improving.</p>
                    <p>I am interested in junior software engineering opportunities and meaningful freelance projects where I can contribute, collaborate, solve problems, and continue growing as a developer.</p>
                    <div className="about-actions">
                        <a className="button button-primary" href="/JonathanA-resume.pdf" target="_blank" rel="noopener noreferrer">Download Resume</a>
                        <a className="button button-secondary" href="https://drive.google.com/file/d/1Tw7kwfaQ0VRoj1ria4pPSMcuuMfdhzyI/view?usp=drive_link" target="_blank" rel="noopener noreferrer">View Development Certificate</a>
                    </div>
                </div>
                <div className="about-facts">
                    <div><span>Education</span><strong>B.Eng, 2023</strong></div>
                    <div><span>Location</span><strong>Abuja, Nigeria</strong></div>
                    <div><span>Availability</span><strong>Remote opportunities</strong></div>
                </div>
            </div>
        </section>
    )
}

export default About;