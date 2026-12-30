import { useRef, useState } from 'react';
import { Link } from 'react-router';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import './Trips.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);


/* =============================== */
/* TRAVEL DATABASE */
/* =============================== */

const trip = {

  country: 'Estonia',

  program: 'Data Storytelling in a Digital Nation',

  dates: 'December 11–21, 2026',

  institution: 'University of Florida',

  description:
    'An interdisciplinary study abroad experience exploring digital society, culture, environmental science, and the role of data in communicating our understanding of the world.',

  reflection:
    'Traveling through Estonia allowed me to experience a different culture, explore unfamiliar ecosystems, and investigate the relationship between human activity and ecological observations.',

  photos: [

    {
      file: 'tallinn.JPG',
      label: 'Winter in Tallinn, Estonia'
    },

    {
      file: 'nature.JPG',
      label: 'Exploring Estonia’s forests and wetlands'
    },

    {
      file: 'fieldwork.png',
      label: 'The Unseen Forest: Biodiversity and Accessibility in Estonia'
    }

  ]

};


/* =============================== */
/* PHOTOGRAPH COMPONENT */
/* =============================== */

function TravelPhoto({ photo, className = '' }) {

  const [failed, setFailed] = useState(false);

  const imagePath =
    `${import.meta.env.BASE_URL}images/estonia/${photo.file}`;

  return (

    <figure className={`travel-photo ${className}`}>

      {!failed ? (

        <img
          src={imagePath}
          alt={photo.label}
          loading="lazy"
          onError={() => setFailed(true)}
        />

      ) : (

        <div className="photo-placeholder">

          Unable to load {photo.file}

        </div>

      )}

      <figcaption>

        {photo.label}

      </figcaption>

    </figure>

  );

}


/* =============================== */
/* TRAVEL SECTION */
/* =============================== */

function Trips() {

  const sectionRef = useRef(null);


  /* SCROLL ANIMATIONS */

  useGSAP(() => {

    const root = sectionRef.current;

    const feature =
      root.querySelector('.trip-feature');

    const cover =
      root.querySelector('.trip-cover');

    const introduction =
      root.querySelector('.trip-introduction');

    const nature =
      root.querySelector('.nature-collage');

    const fieldwork =
      root.querySelector('.fieldwork-content');

    const media = gsap.matchMedia();


    media.add(

      '(prefers-reduced-motion: no-preference)',

      () => {


        /* TRAVEL INTRODUCTION */

        const timeline = gsap.timeline({

          scrollTrigger: {

            trigger: feature,

            start: 'top 85%',

            end: 'top 25%',

            scrub: 1

          }

        });


        /* PHOTOGRAPH REVEAL */

        timeline.fromTo(

          cover,

          {
            clipPath: 'inset(100% 0% 0% 0%)',
            opacity: 0,
            y: 35
          },

          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'none'
          }

        );


        /* TEXT REVEAL */

        timeline.fromTo(

          introduction,

          {
            y: 40,
            opacity: 0
          },

          {
            y: 0,
            opacity: 1,
            duration: 0.7
          },

          '-=0.6'

        );


        /* NATURE PHOTOGRAPHS */

        gsap.fromTo(

          nature,

          {
            x: -35,
            opacity: 0
          },

          {
            x: 0,
            opacity: 1,

            scrollTrigger: {

              trigger: nature,

              start: 'top 90%',

              end: 'top 45%',

              scrub: 1

            }

          }

        );


        /* FIELDWORK RESEARCH */

        gsap.fromTo(

          fieldwork,

          {
            x: 35,
            opacity: 0
          },

          {
            x: 0,
            opacity: 1,

            scrollTrigger: {

              trigger: fieldwork,

              start: 'top 90%',

              end: 'top 45%',

              scrub: 1

            }

          }

        );

      }

    );


    return () => media.revert();


  }, {

    scope: sectionRef

  });


  return (

    <section

      id="travel"

      className="trips-section"

      ref={sectionRef}

    >


      {/* =============================== */}
      {/* SECTION HEADING */}
      {/* =============================== */}

      <header className="trips-header">

        <p className="section-label">

          INTERNATIONAL EXPERIENCES

        </p>

        <h2>

          Travel & Exploration

        </h2>

        <p>

          Learning beyond familiar horizons.

        </p>

      </header>


      {/* =============================== */}
      {/* ESTONIA INTRODUCTION */}
      {/* =============================== */}

      <article className="trip-feature">


        {/* TALLINN PHOTOGRAPHY */}

        <TravelPhoto

          photo={trip.photos[0]}

          className="trip-cover"

        />


        {/* TEXT */}

        <div className="trip-introduction">

          <span className="trip-dates">

            {trip.dates}

          </span>

          <h3>

            {trip.country}

          </h3>

          <h4>

            {trip.program}

          </h4>

          <p className="trip-institution">

            {trip.institution}

          </p>

          <p className="trip-description">

            {trip.description}

          </p>

          <p className="trip-description">

            {trip.reflection}

          </p>


          {/* INTERNAL SCROLL LINK */}

          <Link

            to="#estonia-fieldwork"

            className="trip-link"

          >

            From exploration to research ↓

          </Link>

        </div>

      </article>


      {/* =============================== */}
      {/* NATURE AND FIELDWORK */}
      {/* =============================== */}

      <div

        id="estonia-fieldwork"

        className="trip-gallery"

      >


        {/* NATURE COLLAGE */}

        <TravelPhoto

          photo={trip.photos[1]}

          className="nature-collage"

        />


        {/* RESEARCH CONTENT */}

        <div className="fieldwork-content">

          <p className="section-label">

            FROM EXPLORATION TO RESEARCH

          </p>

          <h3>

            The Unseen Forest

          </h3>

          <h4>

            Biodiversity and Accessibility in Estonia

          </h4>

          <p>

            During my study abroad experience,
            I investigated how human accessibility
            influences the spatial distribution
            of digital biodiversity observations
            across Estonia.

          </p>


          {/* RESEARCH STATISTICS */}

          <div className="research-numbers">

            <div>

              <strong>40,669</strong>

              <span>Raw records processed</span>

            </div>

            <div>

              <strong>1,850</strong>

              <span>Geographic grid cells</span>

            </div>

            <div>

              <strong>5-fold</strong>

              <span>Spatial cross-validation</span>

            </div>

          </div>


          {/* RESEARCH FINDINGS */}

          <p>

            Using Python, geospatial analysis,
            and random forest models, I found that
            road and trail density were the strongest
            predictors of observation intensity.

          </p>

          <p>

            The project examines how human behavior
            may shape biodiversity datasets and
            highlights the importance of considering
            observation bias when interpreting
            ecological information.

          </p>


          {/* SCIENTIFIC RESEARCH FIGURE */}

          <TravelPhoto

            photo={trip.photos[2]}

            className="research-map"

          />


          {/* DEDICATED RESEARCH PAGE LINK */}

          <Link

            to="/research/estonia"

            className="trip-link"

          >

            Read the full research case study ↗

          </Link>

        </div>

      </div>

    </section>

  );

}

export default Trips;