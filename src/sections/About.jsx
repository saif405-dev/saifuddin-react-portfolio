
import {
  Code2,
  Lightbulb,
  Rocket,
  Target,
  Monitor,
  Database,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";
import AboutIntro from "../components/about/AboutIntro";
import AboutProfile from "../components/about/AboutProfile";
import AboutHighlightCard from "../components/about/AboutHighlightCard";
import AboutTimelineItem from "../components/about/AboutTimelineItem";
import AboutClosing from "../components/about/AboutClosing";

const highlights = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Building modern web applications with frontend and backend technologies.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "Combining creative ideas with practical solutions to build useful digital experiences.",
  },
  {
    icon: Rocket,
    title: "Continuous Learning",
    description:
      "Always exploring new technologies and improving my development skills.",
  },
  {
    icon: Target,
    title: "Problem Solving",
    description:
      "Focused on writing clean code and creating user-friendly solutions.",
  },
];

const journey = [
  {
    number: "01",
    title: "My Foundation",
    description:
      "Completed a Diploma in Computer Science & Engineering from Brainware University, building a foundation in programming and computer science.",
  },
  {
    number: "02",
    title: "My Development Journey",
    description:
      "Started building practical projects using HTML, CSS, JavaScript, PHP, MySQL and modern web technologies.",
  },
  {
    number: "03",
    title: "Full Stack Development",
    description:
      "Expanded my skills into React, Node.js, Express and MongoDB while developing real-world web application projects.",
  },
  {
    number: "04",
    title: "What's Next",
    description:
      "Continuously improving my technical abilities, exploring new technologies and working towards becoming a professional software developer.",
  },
];

function About() {
  return (
    <>
    <section id="about" className="page-section about-section">
      <div className="section-kicker">
        01 / ABOUT ME
      </div>

      <div className="section-title-row">
        <div>
          <h2>
            A little about
            <br />
            <em>who I am.</em>
          </h2>

          <p>
            My background, passion and journey into technology.
          </p>
        </div>

        <span className="count-label">MY STORY</span>
      </div>

      {/* Introduction */}
      <div className="about-intro">
        <AboutIntro
          label="HELLO, I'M SAIFUDDIN"
          title="Turning ideas into"
          emphasizedTitle="digital experiences."
          paragraphs={[
            "I'm Saifuddin Mondal, an aspiring Full Stack Developer passionate about building modern, responsive and functional web applications. I enjoy transforming ideas into digital solutions through thoughtful design, clean code and practical development.",
            "My development journey includes working with frontend technologies, backend systems, databases and API integrations. I love learning new technologies and improving my ability to solve real-world problems.",
          ]}
          link={{ href: "#contact", text: "Let's work together" }}
        />

        <AboutProfile
          imageSrc="/Saifuddin.jpeg"
          imageAlt="Saifuddin Mondal"
          label="DEVELOPER PROFILE"
          name="Saifuddin Mondal"
          role="Full Stack Developer"
          details={[
            { icon: Monitor, text: "Web Development" },
            { icon: Database, text: "Backend & Database" },
            { icon: GraduationCap, text: "Computer Science" },
            { icon: BriefcaseBusiness, text: "Open to Opportunities" },
          ]}
        />
      </div>

      {/* Highlights */}
      <div className="about-subheading">
        <div>
          <span className="panel-label">WHAT DEFINES ME</span>
          <h3>How I approach development.</h3>
        </div>
      </div>

      <div className="about-highlights">
        {highlights.map((item, index) => {
          return (
            <AboutHighlightCard
              key={item.title}
              {...item}
              index={index}
            />
          );
        })}
      </div>

      {/* Journey */}
      <div className="about-subheading journey-heading">
        <div>
          <span className="panel-label">MY JOURNEY</span>
          <h3>From learning to building.</h3>
        </div>
      </div>

      <div className="about-timeline">
        {journey.map((item) => (
          <AboutTimelineItem key={item.number} {...item} />
        ))}
      </div>

      {/* Closing */}
      <AboutClosing
        label="THE NEXT CHAPTER"
        title="Always learning."
        emphasizedTitle="Always building."
        description="I'm looking forward to collaborating with people, contributing to meaningful projects and growing as a developer."
        link={{ href: "#contact", text: "Get in touch" }}
      />
    </section>
    </>
  );
}

export default About;
