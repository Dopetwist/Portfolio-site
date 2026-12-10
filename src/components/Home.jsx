function Home() {
    return (
        <section id="home" className="hero section-shell">
            <div className="hero-content">
                <p className="hero-eyebrow">Jonathan Afugwobi</p>
                <h1>I build web applications that turn complex workflows into clear, usable experiences.</h1>
                <p className="hero-role">Full-Stack Software Developer</p>
                <p className="hero-summary">
                    I develop responsive web interfaces, REST APIs, and database-driven applications using React, Node.js, Express, and PostgreSQL. From authentication and data management to deployment, I enjoy building practical solutions that make everyday tasks easier and digital experiences more intuitive.
                </p>
                <div className="hero-actions">
                    <a className="button button-primary" href="#project">Explore My Work</a>
                    <a className="button button-secondary" href="/JonathanA-resume.pdf" download>Download Resume</a>
                    <a className="text-link" href="#contact">Let's Connect</a>
                </div>
            </div>
            <div className="hero-profile" aria-label="Jonathan Afugwobi">
                <img src="/images/Profile-pic.png" alt="Jonathan Afugwobi" width="620" height="860" fetchPriority="high" />
                <div className="hero-profile-note">
                    <span>Frontend and backend</span>
                    <strong>React, Node.js, PostgreSQL</strong>
                </div>
            </div>
        </section>
    )
}

export default Home;