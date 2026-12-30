import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

import {
  artworks,
  artCategories,
} from "./artworks";

import "./CreativePages.css";


// ========================================
// IMAGE PATHS
// ========================================

const BASE = import.meta.env.BASE_URL;

const designImage = (name) =>
  `${BASE}images/design/${name}.png`;

const PORTRAIT_FILE = "portrait.jpg";
<figure className="about-portrait">

  <img
    src={`${import.meta.env.BASE_URL}images/about/portrait.jpg`}
    alt="Portrait of Chayel Solar"
  />

  <figcaption>
    Chayel Solar · University of Florida
  </figcaption>

</figure>

// ========================================
// SCROLL REVEAL ANIMATION
// ========================================

function useScrollReveal(containerRef, dependency) {

  useEffect(() => {

    const container = containerRef.current;

    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const elements = container.querySelectorAll(
      "[data-reveal]"
    );

    const observer = new IntersectionObserver(

      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add(
              "is-visible"
            );

            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.08,
      }

    );


    elements.forEach((element) => {

      element.classList.add("reveal-pending");

      observer.observe(element);

    });


    return () => {

      observer.disconnect();

      elements.forEach((element) => {
        element.classList.remove("reveal-pending");
      });

    };

  }, [containerRef, dependency]);

}


// ========================================
// ART & ILLUSTRATION PAGE
// ========================================

export function ArtPage() {

  const pageRef = useRef(null);
  const dialogRef = useRef(null);

  const [currentCategory, setCurrentCategory] =
    useState("All");

  const [selectedArtwork, setSelectedArtwork] =
    useState(null);


  // ARTWORK CATEGORIES

  const categories = [

    "All",

    ...artCategories.filter(
      (category) =>
        category.toLowerCase() !== "all"
    ),

  ];


  // FILTER ARTWORKS

  const filteredArtworks =
    currentCategory === "All"
      ? artworks
      : artworks.filter(
          (art) =>
            art.category === currentCategory
        );


  useScrollReveal(
    pageRef,
    currentCategory
  );


  // OPEN AND CLOSE ARTWORK VIEWER

  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selectedArtwork && !dialog.open) {

      dialog.showModal();

    } else if (!selectedArtwork && dialog.open) {

      dialog.close();

    }

  }, [selectedArtwork]);


  // FIND CURRENT ARTWORK INDEX

  const selectedIndex =
    selectedArtwork
      ? filteredArtworks.findIndex(
          (art) => art.id === selectedArtwork.id
        )
      : -1;


  // PREVIOUS ARTWORK

  function previousArtwork() {

    if (
      selectedIndex === -1 ||
      filteredArtworks.length === 0
    ) {
      return;
    }

    const nextIndex =
      (
        selectedIndex -
        1 +
        filteredArtworks.length
      ) % filteredArtworks.length;

    setSelectedArtwork(
      filteredArtworks[nextIndex]
    );

  }


  // NEXT ARTWORK

  function nextArtwork() {

    if (
      selectedIndex === -1 ||
      filteredArtworks.length === 0
    ) {
      return;
    }

    const nextIndex =
      (selectedIndex + 1) %
      filteredArtworks.length;

    setSelectedArtwork(
      filteredArtworks[nextIndex]
    );

  }


  // KEYBOARD NAVIGATION

  function handleLightboxKeyDown(event) {

    if (event.key === "ArrowLeft") {

      event.preventDefault();

      previousArtwork();

    }

    if (event.key === "ArrowRight") {

      event.preventDefault();

      nextArtwork();

    }

  }


  return (

    <main
      ref={pageRef}
      className="creative-page art-page"
    >


      {/* BACK LINK */}

      <Link
        to="/"
        className="back-link"
      >
        ← Home
      </Link>


      {/* PAGE HEADER */}

      <header className="creative-header">

        <div>

          <h1>
            Art & <em>Illustration.</em>
          </h1>

          <p>
            A collection of visual explorations
            in nature, anatomy, architecture,
            and imagined worlds.
          </p>

        </div>

        <img
          src={designImage("flower")}
          alt=""
          aria-hidden="true"
          className="creative-header-rose"
        />

      </header>


      {/* ARTWORK CATEGORY FILTERS */}

      <div className="art-filter">

        {categories.map((item) => (

          <button
            key={item}
            type="button"
            className={
              currentCategory === item
                ? "active"
                : ""
            }
            aria-pressed={
              currentCategory === item
            }
            onClick={() => {

              setSelectedArtwork(null);

              setCurrentCategory(item);

            }}
          >

            {item}

          </button>

        ))}

        <span
          className="art-count"
          aria-live="polite"
        >

          {filteredArtworks.length}{" "}
          {filteredArtworks.length === 1
            ? "work"
            : "works"}

        </span>

      </div>


      {/* AUTOMATIC MASONRY GALLERY */}

      <section
        className="art-gallery"
        aria-label="Artwork gallery"
      >

        {filteredArtworks.map((art) => (

          <figure
            key={art.id}
            className="artwork"
            data-reveal
          >

            <button
              type="button"
              className={`artwork-image ${
                art.dark
                  ? "artwork-dark"
                  : ""
              }`}
              onClick={() => {
                setSelectedArtwork(art);
              }}
              aria-label={`View ${art.title}`}
            >

              <img
                src={art.src}
                alt={art.title}
                loading="lazy"
                decoding="async"
              />

              <span
                className="artwork-expand"
                aria-hidden="true"
              >
                ↗
              </span>

            </button>


            <figcaption>

              <h2>{art.title}</h2>

              <span>
                {art.category}
              </span>

            </figcaption>

          </figure>

        ))}

      </section>


      {/* EMPTY GALLERY */}

      {filteredArtworks.length === 0 && (

        <p className="art-empty">

          No artwork has been added
          to this collection yet.

        </p>

      )}


      {/* FULL SIZE ARTWORK VIEWER */}

      <dialog
        ref={dialogRef}
        className="art-lightbox"
        aria-label="Artwork viewer"
        onClose={() => {
          setSelectedArtwork(null);
        }}
        onKeyDown={handleLightboxKeyDown}
        onClick={(event) => {

          if (event.target === event.currentTarget) {

            setSelectedArtwork(null);

          }

        }}
      >

        {selectedArtwork && (

          <div className="lightbox-content">

            <button
              type="button"
              className="lightbox-close"
              aria-label="Close artwork"
              onClick={() => {
                setSelectedArtwork(null);
              }}
            >
              ×
            </button>


            <div className="lightbox-image">

              <img
                src={selectedArtwork.src}
                alt={selectedArtwork.title}
              />

            </div>


            <div className="lightbox-details">

              <button
                type="button"
                onClick={previousArtwork}
                aria-label="Previous artwork"
                disabled={filteredArtworks.length < 2}
              >
                ←
              </button>


              <div>

                <h2>
                  {selectedArtwork.title}
                </h2>

                <p>
                  {selectedArtwork.category}
                </p>

                {selectedArtwork.description && (

                  <p>

                    {selectedArtwork.description}

                  </p>

                )}

                <span className="lightbox-count">

                  {selectedIndex + 1}{" "}
                  /{" "}
                  {filteredArtworks.length}

                </span>

              </div>


              <button
                type="button"
                onClick={nextArtwork}
                aria-label="Next artwork"
                disabled={filteredArtworks.length < 2}
              >
                →
              </button>

            </div>

          </div>

        )}

      </dialog>


      {/* GALLERY FOOTER */}

      <footer className="creative-footer">

        <p>
          Original artwork by Chayel Solar.
        </p>

      </footer>

    </main>

  );

}


// ========================================
// PERSONAL INTERESTS
// ========================================

const interests = [

  {
    title: "Nature & Conservation",
    image: "fish",

    description:
      "Exploring biodiversity, ecology, and the remarkable patterns found throughout the natural world.",
  },

  {
    title: "Music",
    image: "mandolin",

    description:
      "Playing mandolin and exploring music as another language for creativity and expression.",
  },

  {
    title: "Art & Illustration",
    image: "hands",

    description:
      "Drawing, painting, studying anatomy, and creating imagined environments through traditional and digital media.",
  },

  {
    title: "Travel",
    image: "bird",

    description:
      "Discovering different cultures, landscapes, and perspectives through travel and exploration.",
  },

  {
    title: "Learning & Curiosity",
    image: "headphones",

    description:
      "Reading about mathematics, technology, and science, and constantly finding new subjects to explore.",
  },

  {
    title: "Everyday Interests",
    image: "plants",

    description:
      "Trying new teas, playing ping-pong, spending time with friends, and enjoying the slower moments of life.",
  },

];


// ========================================
// ABOUT PAGE
// ========================================

export function AboutPage() {

  const pageRef = useRef(null);

  useScrollReveal(pageRef);


  return (

    <main
      ref={pageRef}
      className="creative-page about-page"
    >


      {/* BACK LINK */}

      <Link
        to="/"
        className="back-link"
      >
        ← Home
      </Link>


      {/* INTRODUCTION AND PORTRAIT */}

      <section className="about-intro">

        <div className="about-intro-copy">

          <span className="eyebrow">

            Data Science / Bioinformatics /
            Machine Learning

          </span>


          <h1>

            Hi, I'm <em>Chayel.</em>

          </h1>


          <p>

            I am a student, researcher, writer,
            and artist interested in understanding
            the patterns of life.

          </p>


          <p>

            I study Data Science at the University
            of Florida, where I am pursuing a minor
            in Bioinformatics and exploring
            applications of statistical modeling
            and machine learning in healthcare,
            ecology, and quantitative biology.

          </p>


          <p>

            My background in digital media design
            informs how I approach computational
            problems. I am interested not only in
            discovering patterns within data, but
            also in communicating those discoveries
            through meaningful visual and written
            stories.

          </p>

        </div>


        <figure className="about-portrait">

          <img
            src={`${BASE}images/about/${PORTRAIT_FILE}`}
            alt="Portrait of Chayel Solar"
          />

          <figcaption>

            Chayel Solar · University of Florida

          </figcaption>

        </figure>

      </section>


      {/* PERSONAL BACKGROUND */}

      <section
        className="about-story"
        data-reveal
      >

        <h2>

          A little about my background.

        </h2>


        <p>

          As a first-generation undergraduate,
          my educational journey has been shaped
          by curiosity, independent learning,
          and a desire to explore different
          disciplines.

        </p>


        <p>

          My unconventional educational upbringing
          encouraged me to appreciate both the
          scientific and creative aspects of the
          world. I developed interests in visual
          storytelling, mathematics, nature,
          writing, and the ways these subjects
          intersect.

        </p>


        <p>

          I previously studied Digital Media
          Design at Florida Gulf Coast University,
          where I also became involved in academic
          mentorship and teaching. These
          experiences helped shape my appreciation
          for communicating ideas and supporting
          others in their educational journeys.

        </p>

      </section>


      {/* ACADEMIC INTERESTS */}

      <section
        className="about-story"
        data-reveal
      >

        <h2>

          What I'm interested in.

        </h2>


        <p>

          I am particularly interested in using
          statistical modeling, machine learning,
          and computational approaches to better
          understand biological and human systems.

        </p>


        <p>

          My research interests include
          bioinformatics, computational biology,
          ecological modeling, healthcare,
          data visualization, and the application
          of quantitative methods to meaningful
          real-world questions.

        </p>


        <Link
          to="/research"
          className="primary-button"
        >

          Explore my research ↗

        </Link>

      </section>


      {/* PERSONAL INTERESTS */}

      <section className="about-interests">

        <div
          className="creative-header"
          data-reveal
        >

          <div>

            <h2>

              Beyond academics.

            </h2>

            <p>

              A few of the things that make
              me who I am outside the classroom.

            </p>

          </div>

        </div>


        <div className="interest-grid">

          {interests.map((interest) => (

            <article
              key={interest.title}
              className="interest-card"
              data-reveal
            >

              <img
                src={designImage(interest.image)}
                alt=""
                aria-hidden="true"
                loading="lazy"
              />

              <h3>
                {interest.title}
              </h3>

              <p>
                {interest.description}
              </p>

            </article>

          ))}

        </div>

      </section>


      {/* LOOKING FORWARD */}

      <section
        className="about-future"
        data-reveal
      >

        <h2>

          Looking forward.

        </h2>


        <p>

          My goal is to become a scientific
          communicator and numerical problem
          solver working at the intersection
          of computation, human health,
          and environmental sustainability.

        </p>


        <p>

          I hope to continue building projects
          that connect scientific discovery,
          creative thinking, and meaningful
          communication.

        </p>


        <p>

          <em>

            I never want to stop being a student.

          </em>

        </p>

      </section>


      {/* CONNECT */}

      <footer className="creative-footer">

        <h2>Let's connect.</h2>

        <p>

          I'm always interested in learning about
          new research, creative projects,
          and opportunities for collaboration.

        </p>

        <div className="about-social-links">

          <a
            href="https://www.linkedin.com/in/chayelrssolar/"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >

            LinkedIn ↗

          </a>

          <a
            href="https://github.com/Chayel-Solar"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >

            GitHub ↗

          </a>

        </div>

      </footer>

    </main>

  );

}