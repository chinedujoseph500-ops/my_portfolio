"use client"

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand-mark" href="#home" aria-label="CJO — Home">CJO<span>.</span></a>
        <div className="nav-links">
          {links.map(([label, href]) => (
            <a href={href} key={href}>{label}</a>
          ))}
        </div>
        <a className="nav-cta" href="#contact">Let&apos;s talk <span>↗</span></a>
      </nav>
    </header>
  );
}
