"use client"

const quickLinks = [
  { number: "01", title: "A little about me", detail: "The person behind the pixels.", href: "#about" },
  { number: "02", title: "Selected projects", detail: "Ideas made useful and real.", href: "#projects" },
  { number: "03", title: "Start a conversation", detail: "Let’s make something meaningful.", href: "#contact" },
];

export default function Home() {
  return (
    <section id="home" className="hero-section section-anchor">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <div className="hero-content">
        <p className="eyebrow"><span className="eyebrow-line" /> PORTFOLIO / 2026</p>
        <div className="portrait-frame">
          {/* Add your portrait at public/images/profile.jpg, or change this path. */}
          <img src="/images/profile.jpg" alt="Portrait of Chinedu Joseph Ogwu"
            onError={(e) => { e.currentTarget.style.display = "none"; }} />
          <div className="portrait-fallback">CJO</div>
          <span className="portrait-ring" />
        </div>
        <h1>Chinedu Joseph <em>Ogwu.</em></h1>
        <p className="hero-role">Law graduate <span>·</span> Fullstack Web Developer</p>
        <p className="hero-intro">I build websites, web apps and apps for individuals, SMEs and corporate bodies.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
          <a className="text-link" href="#contact">Get in touch <span>↗</span></a>
        </div>
        <div className="quick-links">
          {quickLinks.map((item) => (
            <a className="quick-card" href={item.href} key={item.number}>
              <span className="quick-number">{item.number}</span>
              <span className="quick-title">{item.title}</span>
              <span className="quick-detail">{item.detail}</span>
              <span className="quick-arrow">↗</span>
            </a>
          ))}
        </div>
      </div>
      <div className="hero-side-note">DESIGN · DEVELOPMENT · DIGITAL SOLUTIONS</div>
    </section>
  );
}
