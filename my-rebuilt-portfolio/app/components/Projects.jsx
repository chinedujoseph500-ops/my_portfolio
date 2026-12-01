"use client"

const projects = [
  { number: "01", name: "Project One", type: "WEB DESIGN / DEVELOPMENT", description: "A short description of the project, the challenge it addresses and the solution you created.", image: "/images/project-1.jpg", url: "https://example.com" },
  { number: "02", name: "Project Two", type: "WEB APPLICATION", description: "Describe the key features, your contribution and the value this project delivers to its users.", image: "/images/project-2.jpg", url: "https://example.com" },
  { number: "03", name: "Project Three", type: "FULLSTACK DEVELOPMENT", description: "Add a concise overview of the project, the tools used and what makes the result worth exploring.", image: "/images/project-3.jpg", url: "https://example.com" },
];

export default function Projects() {
  return (
    <section id="projects" className="content-section projects-section section-anchor">
      <div className="section-kicker"><span>02 / SELECTED WORK</span><span className="kicker-line" /></div>
      <div className="section-heading-row">
        <div><p className="eyebrow">A FEW THINGS I’VE MADE</p><h2>Projects<span className="heading-period">.</span></h2></div>
        <p className="section-description">A selection of work I am proud of.</p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-image-wrap">
              <img src={project.image} alt={`${project.name} screenshot`}
                onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <div className="project-image-placeholder"><span>PROJECT {project.number}</span><b>YOUR<br />SCREENSHOT</b><small>Replace this image in /public/images</small></div>
              <span className="project-index">{project.number}</span>
            </div>
            <div className="project-info">
              <p className="project-type">{project.type}</p><h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Visit live site <span>↗</span></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
