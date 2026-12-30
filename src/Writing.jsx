import { Link } from "react-router";

import "./Writing.css";


const BASE = import.meta.env.BASE_URL;


// ========================================
// RESEARCH PAPERS
// ========================================

const researchPapers = [

  {
    title: "The Unseen Forest",

    subtitle:
      "Biodiversity and Accessibility in Estonia",

    category:
      "Ecology / Geospatial Machine Learning",

    description:
      "An investigation into the relationship between human accessibility and biodiversity observation bias across Estonia, examining how transportation infrastructure and environmental characteristics influence digital biodiversity records.",

    pdf: "estonia-research.pdf",

    github:
      "https://github.com/Chayel-Solar/study-on-biodiversity-bias",

    project: "/research/estonia",
  },

  {
    title: "Tourism & Gentrification in Hawaii",

    subtitle:
      "Independent Social Science Research",

    category:
      "Economics / Social Inequality",

    description:
      "An independent research paper examining the relationship between tourism, economic development, gentrification, and their consequences for local communities in Hawaii.",

    pdf: "hawaii-gentrification.pdf",
  },

];


// ========================================
// PDF LINK COMPONENT
// ========================================

function PaperLink({ filename, children }) {

  return (

    <a
      href={`${BASE}papers/${filename}`}
      target="_blank"
      rel="noopener noreferrer"
      className="writing-button"
    >

      {children}

    </a>

  );

}


// ========================================
// WRITING PAGE
// ========================================

export default function Writing() {

  return (

    <main className="writing-page">


      {/* BACK LINK */}

      <Link
        to="/"
        className="writing-back"
      >
        ← Home
      </Link>


      {/* PAGE HEADER */}

      <header className="writing-header">

        <div>

          <h1>

            Writing & <em>Publications.</em>

          </h1>

          <p>

            Exploring scientific, philosophical,
            and human questions through research,
            journalism, and creative storytelling.

          </p>

        </div>


        <img
          src={`${BASE}images/design/flower.png`}
          alt=""
          aria-hidden="true"
          className="writing-header-art"
        />

      </header>


      {/* ====================================
          ARTICLES AND ESSAYS
      ==================================== */}

      <section className="writing-section">


        <div className="writing-section-heading">

          <h2>Articles & Essays.</h2>

          <span>
            Science / Philosophy / Society
          </span>

        </div>


        <article className="featured-article">


          <div className="featured-article-visual">

            <div className="equation-decoration">

              <span>∂u</span>

              <span>∇²u</span>

              <span>∇ · u = 0</span>

            </div>

            <div className="equation-main">

              ∇

            </div>

            <p>

              Mathematics & Artificial Intelligence

            </p>

          </div>


          <div className="featured-article-content">

            <p className="writing-category">

              PRISM — UF Honors Literary Magazine

            </p>


            <p className="writing-status">

              Article Manuscript · Information & Opinion

            </p>


            <h3>

              AI cracks million-dollar math problem.

            </h3>


            <h4>

              But were the ethics of the endeavor
              sound? If not, does it matter?

            </h4>


            <p>

              An exploration of the ethical questions
              surrounding artificial intelligence in
              mathematical research, scientific
              authorship, intellectual credit,
              and the importance of conceptual
              understanding.

            </p>


            <div className="writing-actions">

              <PaperLink filename="ai-mathematics.pdf">

                Read article ↗

              </PaperLink>

            </div>

          </div>

        </article>


        <div className="writing-role">

          <h3>PRISM Staff Writer</h3>

          <span>

            September 2026 – Present

          </span>

          <p>

            Writing at the intersection of mathematics,
            artificial intelligence, ethics, science,
            and society for the University of Florida's
            Honors Literary Magazine.

          </p>

        </div>

      </section>


      {/* ====================================
          RESEARCH PAPERS
      ==================================== */}

      <section className="writing-section">


        <div className="writing-section-heading">

          <h2>Research Papers.</h2>

          <span>

            Academic & Independent Research

          </span>

        </div>


        <div className="research-paper-list">


          {researchPapers.map((paper) => (

            <article
              key={paper.title}
              className="research-paper"
            >


              <div className="paper-document">

                <div
                  className="paper-document-icon"
                  aria-hidden="true"
                >

                  <span />

                  <span />

                  <span />

                  <span />

                  <span />

                  <span />

                </div>

                <p>PDF</p>

              </div>


              <div className="paper-content">

                <p className="writing-category">

                  {paper.category}

                </p>


                <h3>

                  {paper.title}

                </h3>


                <h4>

                  {paper.subtitle}

                </h4>


                <p>

                  {paper.description}

                </p>


                <div className="writing-actions">

                  <PaperLink filename={paper.pdf}>

                    Read research paper ↗

                  </PaperLink>


                  {paper.project && (

                    <Link
                      to={paper.project}
                      className="writing-text-link"
                    >

                      View project ↗

                    </Link>

                  )}


                  {paper.github && (

                    <a
                      href={paper.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="writing-text-link"
                    >

                      GitHub ↗

                    </a>

                  )}

                </div>

              </div>

            </article>

          ))}


        </div>

      </section>


      {/* ====================================
          CREATIVE AUTHORSHIP
      ==================================== */}

      <section className="writing-section">


        <div className="writing-section-heading">

          <h2>Creative Authorship.</h2>

          <span>

            Fiction & Illustration

          </span>

        </div>


        <article className="book-feature">


          <div className="book-visual">

            <img
              src={`${BASE}images/design/bird.png`}
              alt=""
              aria-hidden="true"
            />


            <div className="book-symbols">

              <span>X</span>

              <span>Y</span>

              <span>Z</span>

            </div>


            <p>

              THE GLITCH

            </p>

          </div>


          <div className="book-content">

            <p className="writing-category">

              Independently Published Novel

            </p>


            <h3>

              Legends of X Y & Z

            </h3>


            <h4>

              Book One: The Glitch

            </h4>


            <p>

              An independently published and illustrated
              children's adventure novel featuring
              imagination, friendship, technology,
              and exploration.

            </p>


            <p>

              Combining my interests in creative
              writing and visual storytelling,
              I developed both the narrative
              and the illustrations.

            </p>


            <div className="book-details">

              <div>

                <strong>40+</strong>

                <span>Illustrations</span>

              </div>

              <div>

                <strong>Author</strong>

                <span>& Illustrator</span>

              </div>

            </div>


            <a
              href="https://www.legendsofxyz.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="writing-button"
            >

              Visit book website ↗

            </a>

          </div>

        </article>


        {/* CURRENT MANUSCRIPT */}

        <article className="current-manuscript">

          <div>

            <p className="writing-category">

              Work in Progress

            </p>

            <h3>

              Second Novel

            </h3>

            <p>

              Currently developing a second fiction
              manuscript, continuing my exploration
              of narrative writing, character
              development, and creative worldbuilding.

            </p>

          </div>


          <div className="manuscript-stat">

            <strong>70,000</strong>

            <span>Approximate words</span>

          </div>

        </article>

      </section>


      {/* PAGE FOOTER */}

      <footer className="writing-page-footer">

        <Link
          to="/research"
          className="writing-text-link"
        >

          Explore my research ↗

        </Link>

        <Link
          to="/art"
          className="writing-text-link"
        >

          Explore my illustrations ↗

        </Link>

      </footer>


    </main>

  );

}