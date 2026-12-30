import { useEffect, useRef } from "react";
import { Link } from "react-router";
import "./Experience.css";
import Skills, { ResumeDownload } from "./Skills";

// ========================================
// PROFESSIONAL EXPERIENCE
// ========================================

const experiences = [
  {
    title: "Staff Writer",
    institution: "PRISM — UF Honors Literary Magazine",
    date: "September 2026 – Present",
    category: "Writing & Communication",

    description:
      "Exploring scientific, ethical, and philosophical questions through literary and scientific writing.",

    responsibilities: [
      "Develop writing on artificial intelligence, mathematics, and society.",
      "Communicate complex ideas through accessible scientific and creative writing.",
    ],

    skills: [
      "Scientific Writing",
      "Research",
      "Communication",
    ],
  },

  {
    title: "Introductory Statistics Teaching Assistant",
    institution: "University of Florida",
    date: "August 2026 – Present",
    category: "Teaching",

    description:
      "Supporting undergraduate students in developing statistical reasoning and quantitative problem-solving skills.",

    responsibilities: [
      "Lead weekly introductory statistics lab sessions.",
      "Facilitate classroom discussions and encourage critical thinking.",
      "Provide individualized assistance through office and tutoring hours.",
      "Collaborate with professors and teaching assistants to improve instructional materials.",
    ],

    skills: [
      "Statistics",
      "Teaching",
      "Quantitative Reasoning",
      "Mentorship",
    ],
  },

  {
    title: "Member & Mentee",
    institution: "Association for Women in Mathematics",
    date: "August 2025 – Present",
    category: "Academic Involvement",

    description:
      "Participating in a community dedicated to mathematical development, academic exploration, and peer mentorship.",

    responsibilities: [
      "Participate in mathematical and professional development opportunities.",
      "Engage in academic mentorship and collaborative learning.",
    ],

    skills: [
      "Mathematics",
      "Collaboration",
      "Professional Development",
    ],
  },

  {
    title: "Elements of Honors Teaching Assistant",
    institution: "Florida Gulf Coast University",
    date: "August – December 2024",
    category: "Teaching",

    description:
      "Supported incoming university students in developing academic independence and effective learning strategies.",

    responsibilities: [
      "Facilitated classroom activities and lesson plans.",
      "Encouraged student participation and academic confidence.",
      "Taught time management, study strategies, and independent learning methods.",
    ],

    skills: [
      "Public Speaking",
      "Teaching",
      "Student Development",
    ],
  },

  {
    title: "Early College Programs Mentor",
    institution: "Florida Gulf Coast University",
    date: "June 2024 – August 2025",
    category: "Leadership & Mentorship",

    description:
      "Guided incoming dual-enrollment students through their transition into university life.",

    responsibilities: [
      "Created informational manuals and weekly academic communications.",
      "Conducted individual meetings to understand each student's goals.",
      "Connected students with research, internships, and teaching opportunities.",
      "Supported students in navigating university resources.",
    ],

    skills: [
      "Leadership",
      "Mentorship",
      "Organization",
      "Communication",
    ],
  },
];


// ========================================
// EDUCATION
// ========================================

const education = [
  {
    institution: "University of Florida",
    degree: "Bachelor of Science in Data Science",
    specialization: "Minor in Bioinformatics",
    date: "2025 – 2029 (Expected)",

    activities: [
      "Honors College",
      "Dean's List",
      "Association for Women in Mathematics",
      "Medi-Gators Shadowing Program",
      "Introductory Statistics Teaching Assistant",
    ],
  },

  {
    institution: "Florida Gulf Coast University",
    degree: "Coursework in Digital Media Design",
    specialization: "Early College Programs",
    date: "2023 – 2025",

    activities: [
      "Honors College",
      "President's List",
      "Early College Programs Mentor",
      "Teaching Assistant",
      "Orientation Leader",
    ],
  },
];

{/* TECHNICAL SKILLS */}

<Skills />
// ========================================
// EXPERIENCE PAGE
// ========================================

export default function Experience() {

  const timelineRef = useRef(null);
  const educationRef = useRef(null);


  // ========================================
  // SCROLL-TO-EDUCATION BUTTON
  // ========================================

  function scrollToEducation() {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    educationRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });

  }


  // ========================================
  // BOTANICAL TIMELINE ANIMATION
  // ========================================

  useEffect(() => {

    const timeline = timelineRef.current;

    if (!timeline) return;

    let frame = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );


    function updateTimeline() {

      frame = 0;

      const rect = timeline.getBoundingClientRect();

      const trigger = window.innerHeight * 0.72;

      const progress = Math.max(
        0,
        Math.min(
          1,
          (trigger - rect.top) /
            Math.max(rect.height, 1)
        )
      );


      // Grow the main stem

      timeline.style.setProperty(
        "--growth",
        reducedMotion.matches ? 1 : progress
      );


      // Grow each leaf as its experience is reached

      timeline
        .querySelectorAll(".experience-item")
        .forEach((item) => {

          const itemTop =
            item.getBoundingClientRect().top;

          item.classList.toggle(
            "has-grown",
            reducedMotion.matches ||
              itemTop + 30 <= trigger
          );

        });

    }


    function handleScroll() {

      if (frame) return;

      frame = requestAnimationFrame(updateTimeline);

    }


    updateTimeline();


    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleScroll
    );

    reducedMotion.addEventListener(
      "change",
      handleScroll
    );


    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleScroll)
        : null;

    observer?.observe(timeline);


    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );

      reducedMotion.removeEventListener(
        "change",
        handleScroll
      );

      observer?.disconnect();

      if (frame) {
        cancelAnimationFrame(frame);
      }

    };

  }, []);


  return (

    <main className="experience-page">

      {/* BACK LINK */}

      <Link
        to="/"
        className="experience-back"
      >
        ← Home
      </Link>


      {/* PAGE HEADER */}

      <header className="experience-header">

        <div>

          <h1>
            Experience <span>&</span>{" "}
            <em>Leadership.</em>
          </h1>

          <p>
            My experiences in teaching, mentorship,
            scientific communication, and collaborative
            learning.
          </p>
          <ResumeDownload />

        </div>

        <img
          src={`${import.meta.env.BASE_URL}images/design/plants.png`}
          alt=""
          aria-hidden="true"
          className="experience-header-art"
        />

      </header>


      {/* ANIMATED SCROLL ARROW */}

      <div className="experience-scroll-container">

        <button
          type="button"
          className="experience-scroll-button"
          onClick={scrollToEducation}
        >

          <span className="experience-scroll-label">
            Explore my education & experience
          </span>

          <span
            className="experience-scroll-arrow"
            aria-hidden="true"
          >
            ↓
          </span>

        </button>

      </div>


      {/* EDUCATION */}

      <section
        ref={educationRef}
        className="experience-education"
      >

        <h2>Education.</h2>

        <div className="education-grid">

          {education.map((school) => (

            <article
              key={school.institution}
              className="education-card"
            >

              <p className="education-date">
                {school.date}
              </p>

              <h3>{school.institution}</h3>

              <h4>{school.degree}</h4>

              <p className="education-specialization">
                {school.specialization}
              </p>

              <ul>

                {school.activities.map((activity) => (

                  <li key={activity}>
                    {activity}
                  </li>

                ))}

              </ul>

            </article>

          ))}

        </div>

      </section>


      {/* PROFESSIONAL EXPERIENCE HEADING */}

      <div className="experience-section-heading">

        <h2>
          Professional & Academic Experience
        </h2>

        <span>Most recent start dates first ↓</span>

      </div>


      {/* BOTANICAL EXPERIENCE TIMELINE */}

      <section
        ref={timelineRef}
        className="experience-timeline"
        aria-label="Experience timeline"
      >

        <div
          className="experience-stem"
          aria-hidden="true"
        />


        {experiences.map((experience, index) => (

          <article
            key={experience.title}
            className={`experience-item ${
              index % 2 === 0
                ? "experience-left"
                : "experience-right"
            }`}
          >

            {/* Timeline node and leaf */}

            <div
              className="experience-node"
              aria-hidden="true"
            >

              <span className="experience-leaf" />

            </div>


            {/* Experience card */}

            <div className="experience-card">

              <p className="experience-category">
                {experience.category}
              </p>

              <p className="experience-date">
                {experience.date}
              </p>

              <h3>{experience.title}</h3>

              <h4>{experience.institution}</h4>


              <p className="experience-description">
                {experience.description}
              </p>


              {/* Responsibilities */}

              <ul className="experience-responsibilities">

                {experience.responsibilities.map(
                  (responsibility) => (

                    <li key={responsibility}>
                      {responsibility}
                    </li>

                  )
                )}

              </ul>


              {/* Skills */}

              <div className="experience-skills">

                {experience.skills.map((skill) => (

                  <span key={skill}>
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          </article>

        ))}

      </section>


      {/* ADDITIONAL EXPERIENCE */}

      <section className="experience-additional">

        <img
          src={`${import.meta.env.BASE_URL}images/design/hands.png`}
          alt=""
          aria-hidden="true"
        />

        <div>

          <h2>Additional Experience</h2>

          <h3>Medi-Gators Shadowing Program</h3>

          <p>
            Completed 40 hours of physician shadowing,
            gaining exposure to medical practice across
            different specialties.
          </p>

        </div>

      </section>


      {/* LINKEDIN */}

      <section className="experience-connect">

        <img
          src={`${import.meta.env.BASE_URL}images/design/flower.png`}
          alt=""
          aria-hidden="true"
        />

        <div>

          <h2>Let's connect.</h2>

          <a
            href="https://www.linkedin.com/in/chayelrssolar/"
            target="_blank"
            rel="noopener noreferrer"
          >
            View my LinkedIn ↗
          </a>

        </div>

      </section>

    </main>

  );

}