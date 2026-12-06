import { useState } from "react";
import { SocialIcon } from "react-social-icons";
import Icons from "./Icons";
import "../spinner.css";


function Contact() {
    const [status, setStatus] = useState({ type: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: "", message: "" });


        const formData = {
            name: e.target.name.value,
            email: e.target.email.value,
            message: e.target.message.value
        }

        try {

            const res = await fetch("/api/sendEmail", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            const data = res.headers.get("content-type")?.includes("application/json") ? await res.json() : null;

            if (res.ok && data?.success) {
                setStatus({ type: "success", message: "Message sent successfully." });
                e.target.reset();
            } else {
                setStatus({ type: "error", message: data?.error || "The message could not be sent. Please try again or email me directly." });
            }
        } catch (err) {
            console.error("❌ Email error:", err.message);
            setStatus({ type: "error", message: "An unexpected error occurred. Please try again or email me directly." });
        } finally {
            setIsSubmitting(false);
        }

    }


    return (
        <section id="contact" className="section-shell contact-section">
            <div className="section-heading">
                <p className="section-label">Get in Touch</p>
                <h2>Have a project or opportunity in mind?</h2>
                <p> Whether you're looking for a developer to contribute to your team, need a web application built, or simply want to discuss an idea, I'd be glad to hear from you.
                  <br />  I'm open to relevant junior software development opportunities, remote collaborations, and freelance projects.
                </p>
            </div>

            <div className="gen-con">
                <div className="form">
                    <h2> Send me a Message </h2>
                    <p className="respond"> Tell me a little about your project or opportunity. I'll get back to you as soon as I can. </p>

                    <form onSubmit={handleSubmit}>
                        <label htmlFor="name">Name <span className="asterix">*</span></label>
                        <input type="text" name="name" id="name" placeholder="Enter your name" required />

                        <label htmlFor="email">Email <span className="asterix">*</span></label>
                        <input type="email" name="email" id="email" placeholder="Enter your email" required />

                        <label htmlFor="msg">Message <span className="asterix">*</span></label>
                        <textarea name="message" id="msg" placeholder="Write a Message..." rows={7} required></textarea>

                        <button type="submit" id="submit-btn" disabled={isSubmitting}>
                            {isSubmitting ? <><span className="spinner"></span> Sending...</> : <>Send Message <Icons.Send size={22} id="btn-arrow" /></>}
                        </button>

                        <p id="status" className={status.type} role="status" aria-live="polite">{status.message}</p>
                    </form>
                </div>

                <div className="info">
                    <h2> Let's connect </h2>
                    <p className="reach"> You can also reach me directly through email or connect with me on the platforms below. </p>

                    <div className="contact-details">
                        <div className="email">
                            <p className="p-icon"><Icons.Mail size={22} className="detail-icon" />  Email: </p>
                            <a href="mailto:jonathanafugwobi1@gmail.com" className="p-color"> jonathanafugwobi1@gmail.com </a>
                        </div>

                        <div className="phone">
                            <p className="p-icon"><Icons.Phone size={22} className="detail-icon" />  Phone: </p>
                            <a href="tel:+2349069692078" className="p-color"> +234-906-969-2078 </a>
                        </div>

                        <div className="social-link">
                            <SocialIcon url="https://github.com/Dopetwist" style={{ height: 30, width: 30 }} aria-label="Jonathan's github" />
                            <a href="https://github.com/Dopetwist" target="_blank" rel="noopener noreferrer">
                                <p className="p-icon social-link-path"> GitHub: Jonathan Afugwobi </p>
                            </a>
                        </div>

                        <div className="social-link">
                            <SocialIcon url="https://www.linkedin.com/in/jonathan-afugwobi-b960a0264" style={{ height: 30, width: 30 }} aria-label="Jonathan's linkedin" />
                            <a href="https://www.linkedin.com/in/jonathan-afugwobi-b960a0264" target="_blank" rel="noopener noreferrer">
                                <p className="p-icon social-link-path"> LinkedIn: Jonathan Afugwobi </p>
                            </a>
                        </div>

                        <div className="social-link">
                            <SocialIcon url="https://x.com/dopetwist001" style={{ height: 30, width: 30 }} aria-label="Jonathan's X (twitter)" />
                            <a href="https://x.com/dopetwist001" target="_blank" rel="noopener noreferrer">
                                <p className="p-icon social-link-path"> X: @dopetwist001 </p>
                            </a>
                        </div>

                        <div className="address">
                            <p className="p-icon"><Icons.MapPin size={22} className="detail-icon" />  Address: </p>
                            <p className="p-color"> Abuja, Nigeria. </p>
                            <p className="p-color available"> Open to remote opportunities and selected freelance projects. </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact;