import "../../src/slider.css";
const techStack = [
    ["React.js", "/images/tech/react.png"],
    ["JavaScript", "/images/tech/javascript.png"],
    ["Node.js", "/images/slider/node.png"],
    ["Express.js", "/images/tech/express.png"],
    ["PostgreSQL", "/images/tech/postgresql.png"],
    ["Git", "/images/slider/Git-Logo-Vector.jpg"],
    ["GitHub", "/images/svgs/github-icon.svg"],
    ["VS Code", "/images/svgs/vs-code.svg"],
    ["Postman", "/images/svgs/postman.svg"],
    ["Vercel", "/images/slider/vercel.jpg"],
    ["GitHub Copilot", "/images/slider/copilot.jpg"]
];

function Slider() {
    return (
        <section id="slider-main" className="slider-section" aria-label="Technology and tools">
            <p className="slider-title">Technology and tools</p>
            <div className="slider" aria-label="Technology logos">
                <div className="slide-track">
                    {techStack.map((logo, index) => (
                        <div className="tech-slide" key={`original-${index}`}><img src={logo[1]} alt="" /><span>{logo[0]}</span></div>
                    ))}
                    {techStack.map((logo, index) => (
                        <div className="tech-slide" key={`duplicate-${index}`} aria-hidden="true"><img src={logo[1]} alt="" /><span>{logo[0]}</span></div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Slider;