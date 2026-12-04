import React from "react";
import { ArrowUpRight } from "lucide-react";

function AboutIntro({ label, title, emphasizedTitle, paragraphs, link }) {
  return (
    <div className="about-main-card">
      <span className="about-label">{label}</span>

      <h3>
        {title}
        <br />
        <em>{emphasizedTitle}</em>
      </h3>

      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <a href={link.href} className="about-contact-link">
        {link.text}
        <ArrowUpRight size={16} />
      </a>
    </div>
  );
}

export default AboutIntro;
