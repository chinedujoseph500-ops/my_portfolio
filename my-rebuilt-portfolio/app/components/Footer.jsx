"use client"

const contactLinks = [
  { label: "Email", href: "mailto:YOUR_EMAIL@example.com" },
  { label: "Phone", href: "tel:+2340000000000" },
  { label: "GitHub", href: "https://github.com/YOUR_USERNAME" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/YOUR_PROFILE" },
  { label: "Facebook", href: "https://www.facebook.com/YOUR_PROFILE" },
  { label: "Instagram", href: "https://www.instagram.com/YOUR_USERNAME" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} CHINEDU JOSEPH OGWU. <span>All rights reserved.</span></p>
      <div className="footer-links">
        {contactLinks.map((item) => (
          <a key={item.label} href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}>
            {item.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
