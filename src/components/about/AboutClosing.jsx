import React from "react";
import { ArrowUpRight } from "lucide-react";

function AboutClosing({ label, title, emphasizedTitle, description, link }) {
  return (
    <div className="about-closing">
      <div>
        <span className="panel-label">{label}</span>
        <h3>
          {title}
          <br />
          {emphasizedTitle && <>{emphasizedTitle}</>}
        </h3>
        <p>{description}</p>
      </div>

      <a href={link.href} className="about-closing-button">
        {link.text}
        <ArrowUpRight size={17} />
      </a>
    </div>
  );
}

export default AboutClosing;
