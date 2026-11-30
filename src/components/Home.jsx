function Home() {
    return (
        <section id="home" className="hero section-shell">
            <div className="hero-content">
                <p className="hero-eyebrow">Jonathan Afugwobi</p>
                <h1>Building practical web applications and digital experiences that solve real-world problems.</h1>
                <p className="hero-role">Full-Stack Software Developer</p>
                <p className="hero-summary">
                    I build responsive frontend interfaces and database-driven applications with React, Node.js, Express, and PostgreSQL.
                </p>
                <div className="hero-actions">
                    <a className="button button-primary" href="#project">Explore My Work</a>
                    <a className="button button-secondary" href="/JonathanA-resume.pdf" download>Download Resume</a>
                    <a className="text-link" href="#contact">Let's Connect</a>
                </div>
            </div>
            <div className="hero-profile" aria-label="Jonathan Afugwobi">
                <img src="/images/Profile-pic.JPG" alt="Jonathan Afugwobi" />
                <div className="hero-profile-note">
                    <span>Frontend and backend</span>
                    <strong>React, Node.js, PostgreSQL</strong>
                </div>
            </div>
        </section>
    )
}

export default Home;