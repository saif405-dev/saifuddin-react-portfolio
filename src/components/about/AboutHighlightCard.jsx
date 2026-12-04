import React from "react";

function AboutHighlightCard({ icon: Icon, title, description, index }) {
  return (
    <article className="about-highlight-card">
      <div className="about-highlight-top">
        <Icon size={20} />
        <span>0{index + 1}</span>
      </div>

      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export default AboutHighlightCard;
