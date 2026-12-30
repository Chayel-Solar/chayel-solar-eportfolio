import "./Skills.css";


const BASE = import.meta.env.BASE_URL;


// ========================================
// TECHNICAL SKILLS
// ========================================

const skillGroups = [

  {
    title: "Programming & Data Analysis",

    skills: [
      "Python",
      "R",
      "Pandas",
      "NumPy",
      "Jupyter Notebook",
      "Microsoft Excel",
      "Data Cleaning",
      "Data Analysis",
    ],
  },

  {
    title: "Machine Learning & Statistics",

    skills: [
      "Scikit-learn",
      "Random Forests",
      "Statistical Modeling",
      "Cross-Validation",
      "Spatial Cross-Validation",
      "Feature Engineering",
      "Permutation Importance",
      "Model Evaluation",
      "Survival Analysis",
      "Cox Proportional Hazards Models",
      "Lifelines",
    ],
  },

  {
    title: "Geospatial & Environmental Analysis",

    skills: [
      "GeoPandas",
      "Rasterio",
      "Geospatial Analysis",
      "Spatial Data Processing",
      "Environmental Data Analysis",
      "GBIF / iNaturalist Data",
      "OpenStreetMap",
      "ESA WorldCover",
    ],
  },

  {
    title: "Computer Vision & Development",

    skills: [
      "OpenCV",
      "MediaPipe",
      "Streamlit",
      "Git",
      "GitHub",
      "React",
      "HTML",
      "CSS",
    ],
  },

  {
    title: "Research & Scientific Communication",

    skills: [
      "Scientific Writing",
      "Literature Review",
      "Statistical Reasoning",
      "Data Visualization",
      "Matplotlib",
      "Research Methodology",
      "Scientific Communication",
    ],
  },

  {
    title: "Creative Technology",

    skills: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Digital Media Design",
      "Digital Illustration",
      "Animation",
      "Visual Storytelling",
    ],
  },

];


// ========================================
// DOWNLOADABLE RESUME
// ========================================

export function ResumeDownload() {

  return (

    <div className="resume-actions">

      <a
        href={`${BASE}documents/resume.pdf`}
        download="Chayel-Solar-Resume.pdf"
        className="resume-download-button"
      >

        Download résumé ↓

      </a>


      <a
        href={`${BASE}documents/resume.pdf`}
        target="_blank"
        rel="noopener noreferrer"
        className="resume-view-button"
      >

        View résumé ↗

      </a>

    </div>

  );

}


// ========================================
// TECHNICAL SKILLS SECTION
// ========================================

export default function Skills() {

  return (

    <section className="technical-skills">


      {/* SECTION HEADER */}

      <header className="skills-header">

        <div>

          <h2>

            Technical <em>Skills.</em>

          </h2>

          <p>

            Programming languages, computational
            methods, research tools, and creative
            technologies used throughout my work.

          </p>

        </div>

        <img
          src={`${BASE}images/design/hands.png`}
          alt=""
          aria-hidden="true"
          className="skills-illustration"
        />

      </header>


      {/* SKILL CATEGORIES */}

      <div className="skills-grid">

        {skillGroups.map((group) => (

          <article
            key={group.title}
            className="skill-group"
          >

            <h3>

              {group.title}

            </h3>

            <div className="skill-tags">

              {group.skills.map((skill) => (

                <span key={skill}>

                  {skill}

                </span>

              ))}

            </div>

          </article>

        ))}

      </div>


      {/* CURRENT LEARNING */}

      <div className="skills-learning">

        <div>

          <h3>

            Currently exploring

          </h3>

          <p>

            Expanding my computational knowledge
            through new research methods and
            technical tools.

          </p>

        </div>


        <div className="learning-tags">

          <span>Deep Learning</span>

          <span>PyTorch</span>

          <span>TensorFlow</span>

          <span>Bayesian Statistics</span>

          <span>SQL</span>

          <span>Backend Development</span>

        </div>

      </div>

    </section>

  );

}