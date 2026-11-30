function About() {
    return (
        <section id="about" className="section-shell about-section">
            <div className="section-heading">
                <p className="section-label">About</p>
                <h2>Who I am</h2>
            </div>
            <div className="about-layout">
                <div className="about-copy">
                    <p>I am a full-stack software developer focused on building useful, responsive applications. I work across React interfaces, Express APIs, authentication, and PostgreSQL-backed data.</p>
                    <p>My projects range from reading and tenant management applications to business websites and booking experiences. Through them, I have developed a practical approach to turning a problem into clear screens, organized data, and dependable routes.</p>
                    <p>I continue to improve through independent projects and structured learning. I am interested in junior software engineering roles and freelance work where I can contribute to implementation, debugging, and thoughtful user experiences.</p>
                    <div className="about-actions">
                        <a className="button button-primary" href="/JonathanA-resume.pdf" target="_blank" rel="noopener noreferrer">Download CV</a>
                        <a className="button button-secondary" href="https://drive.google.com/file/d/1Tw7kwfaQ0VRoj1ria4pPSMcuuMfdhzyI/view?usp=drive_link" target="_blank" rel="noopener noreferrer">DEV Certificate</a>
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