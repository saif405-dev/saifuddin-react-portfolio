import React from "react";

function AboutTimelineItem({ number, title, description }) {
  return (
    <article className="about-timeline-item">
      <div className="timeline-number">{number}</div>

      <div className="timeline-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default AboutTimelineItem;
