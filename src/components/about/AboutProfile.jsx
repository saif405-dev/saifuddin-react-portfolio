import React from "react";

function AboutProfile({ imageSrc, imageAlt, label, name, role, details }) {
  return (
    <div className="about-profile-card">
      <div className="about-profile-image">
        <img src={imageSrc} alt={imageAlt} />
      </div>

      <div className="about-profile-info">
        <span>{label}</span>
        <h3>{name}</h3>
        <p>{role}</p>
      </div>

      <div className="about-profile-details">
        {details.map((detail) => {
          const Icon = detail.icon;

          return (
            <div key={detail.text}>
              <Icon size={16} />
              <span>{detail.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AboutProfile;
