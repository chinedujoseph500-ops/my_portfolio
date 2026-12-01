"use client"

const hobbies = ["Reading & research", "Creative problem-solving", "Technology", "Music", "Writing", "Learning new things"];
const skills = [
  ["HTML", "Markup & structure"], ["CSS", "Responsive styling"], ["TAILWIND", "Utility-first UI"],
  ["JAVASCRIPT", "Interactive experiences"], ["PYTHON", "Programming"], ["DJANGO", "Web development"],
];
const qualifications = [
  { period: "YEAR – YEAR", title: "Your Degree / Qualification", institution: "Institution name", detail: "Add a short note, honours or relevant details." },
  { period: "YEAR", title: "Additional Qualification", institution: "Institution name", detail: "Add another academic or professional qualification." },
];
const experience = [
  { period: "YEAR – PRESENT", role: "Your Role / Position", organisation: "Company or organisation", detail: "Briefly describe your responsibilities, contributions and achievements." },
  { period: "YEAR – YEAR", role: "Previous Role", organisation: "Company or organisation", detail: "Add a concise explanation of the work you carried out." },
];

export default function About() {
  return (
    <section id="about" className="content-section about-section section-anchor">
      <div className="section-kicker"><span>01 / THE PERSON</span><span className="kicker-line" /></div>
      <div className="about-top">
        <div className="about-photo-wrap">
          <div className="about-photo">
            <img src="/images/profile.jpg" alt="Chinedu Joseph Ogwu"
              onError={(e) => { e.currentTarget.style.display = "none"; }} />
            <div className="about-photo-fallback">CJO<span>Portrait</span></div>
          </div>
          <div className="photo-caption">CURIOUS MIND. PRACTICAL BUILDER.</div>
        </div>
        <div className="about-copy">
          <p className="eyebrow">A QUICK INTRODUCTION</p>
          <h2>About <em>Me</em></h2>
          <p className="about-lead">I’m Chinedu — a law graduate and fullstack web developer with an interest in building thoughtful, accessible and effective digital experiences.</p>
          <p className="body-copy">Use this space to tell your story: your background, what motivates you, the problems you enjoy solving and the value you bring to a team or project. Keep it personal, specific and authentic.</p>
          <a className="button button-primary cv-button" href="/documents/chinedu-ogwu-cv.pdf" target="_blank" rel="noreferrer">
            View / Download my CV <span>↓</span>
          </a>
        </div>
      </div>

      <div className="about-detail-grid">
        <article className="detail-panel hobbies-panel">
          <div className="panel-heading"><span>01</span><h3>Outside the work</h3></div>
          <p className="panel-subtitle">A few things I enjoy.</p>
          <div className="hobby-list">{hobbies.map((hobby, i) => <span key={hobby}><b>0{i + 1}</b>{hobby}</span>)}</div>
        </article>
        <article className="detail-panel skills-panel">
          <div className="panel-heading"><span>02</span><h3>Tools of my trade</h3></div>
          <p className="panel-subtitle">Technologies I work with and continue to develop.</p>
          <div className="skills-grid">{skills.map(([skill, description]) => (
            <div className="skill-item" key={skill}><span className="skill-dot" /><div><b>{skill}</b><small>{description}</small></div></div>
          ))}</div>
        </article>
      </div>

      <div className="timeline-grid">
        <div>
          <div className="panel-heading timeline-heading"><span>03</span><h3>Academic qualifications</h3></div>
          <div className="timeline-list">{qualifications.map((item, i) => (
            <article className="timeline-item" key={i}><span className="timeline-period">{item.period}</span><h4>{item.title}</h4><p className="timeline-org">{item.institution}</p><p>{item.detail}</p></article>
          ))}</div>
        </div>
        <div>
          <div className="panel-heading timeline-heading"><span>04</span><h3>Experience</h3></div>
          <div className="timeline-list">{experience.map((item, i) => (
            <article className="timeline-item" key={i}><span className="timeline-period">{item.period}</span><h4>{item.role}</h4><p className="timeline-org">{item.organisation}</p><p>{item.detail}</p></article>
          ))}</div>
        </div>
      </div>
    </section>
  );
}
