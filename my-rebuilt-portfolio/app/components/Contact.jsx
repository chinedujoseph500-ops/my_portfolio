"use client"

const socials = [
  { label: "Email", value: "YOUR_EMAIL@example.com", href: "mailto:YOUR_EMAIL@example.com", icon: "✉" },
  { label: "Phone", value: "+234 000 000 0000", href: "tel:+2340000000000", icon: "↗" },
  { label: "GitHub", value: "github.com/YOUR_USERNAME", href: "https://github.com/YOUR_USERNAME", icon: "⌘" },
  { label: "LinkedIn", value: "linkedin.com/in/YOUR_PROFILE", href: "https://www.linkedin.com/in/YOUR_PROFILE", icon: "in" },
  { label: "Facebook", value: "facebook.com/YOUR_PROFILE", href: "https://www.facebook.com/YOUR_PROFILE", icon: "f" },
  { label: "Instagram", value: "@YOUR_USERNAME", href: "https://www.instagram.com/YOUR_USERNAME", icon: "◎" },
];

export default function Contact() {
  return (
    <section id="contact" className="content-section contact-section section-anchor">
      <div className="section-kicker"><span>03 / SAY HELLO</span><span className="kicker-line" /></div>
      <div className="section-heading-row contact-heading">
        <div><p className="eyebrow">GOOD THINGS START WITH A CONVERSATION</p><h2>Contact <em>Me</em><span className="heading-period">.</span></h2></div>
        <p className="section-description">Have a project or opportunity in mind? Send me a message.</p>
      </div>
      <div className="contact-grid">
        <div className="contact-form-panel">
          <p className="form-overline">SEND A MESSAGE</p>
          <h3>Let’s work<br /><em>together.</em></h3>
          {/* Replace YOUR_FORMSPREE_ID with the ID from your Formspree form. */}
          <form action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST">
            <label htmlFor="name">Your Name</label>
            <input id="name" name="name" type="text" placeholder="How should I address you?" required />
            <label htmlFor="email">Your Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" required />
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Tell me a little about what you have in mind..." required />
            <button className="button button-primary send-button" type="submit">Send Message <span>↗</span></button>
          </form>
        </div>
        <aside className="elsewhere-panel">
          <p className="form-overline">FIND ME ONLINE</p><h3>Elsewhere<span>.</span></h3>
          <p className="elsewhere-intro">Choose your preferred way to connect. I look forward to hearing from you.</p>
          <div className="social-list">{socials.map((item, i) => (
            <a href={item.href} key={item.label} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined}>
              <span className="social-icon">{item.icon}</span><span className="social-label">{item.label}<small>{item.value}</small></span><span className="social-arrow">↗</span>
            </a>
          ))}</div>
        </aside>
      </div>
    </section>
  );
}
