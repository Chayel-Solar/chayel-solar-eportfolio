import { useState, useRef } from 'react';
import useRoseAnimation from './useRoseAnimation';
import './RoseChart.css';


/* STATISTICS DATABASE */

const statistics = [
  {
    category: 'Ecology',
    label: 'Aluminum recycling',
    value: '95%',
    radius: 135,
    color: '#ADC4B6',
    description:
      'Recycling aluminum saves approximately 95% of the energy required to produce new aluminum.',
    source:
      'https://www.aluminum.org/Recycling'
  },

  {
    category: 'Ecology',
    label: 'Dung beetle strength',
    value: '1,141×',
    radius: 105,
    color: '#ADC4B6',
    description:
      'A horned dung beetle has been recorded pulling 1,141 times its own body weight.',
    source:
      'https://www.qmul.ac.uk/sbbs/news/items/super-bug-worlds-strongest-insect-revealed-by-dr-rob-knell.html'
  },

  {
    category: 'Ecology',
    label: 'Soil biodiversity',
    value: '59%',
    radius: 120,
    color: '#ADC4B6',
    description:
      'An estimated 59% of Earth’s species inhabit soil, with an uncertainty of ±15 percentage points.',
    source:
      'https://pubmed.ncbi.nlm.nih.gov/37549278/'
  },

  {
    category: 'Health',
    label: 'Reading and longevity',
    value: '20%',
    radius: 90,
    color: '#D6A2B1',
    description:
      'Book reading was associated with a 20% lower mortality hazard in a 12-year observational study.',
    source:
      'https://hrs.isr.umich.edu/publications/biblio/8565'
  },

  {
    category: 'Biology',
    label: 'Evolutionary similarities',
    value: '60%',
    radius: 125,
    color: '#D6A2B1',
    description:
      'Approximately 60% of fruit fly genes have similar counterparts in humans.',
    source:
      'https://www.mpg.de/10973625/why-do-scientists-investigate-fruit-flies'
  },

  {
    category: 'Biology',
    label: 'Grip strength',
    value: '14%',
    radius: 85,
    color: '#D6A2B1',
    description:
      'One study found that the little finger contributed approximately 14% of total grip force.',
    source:
      'https://pubmed.ncbi.nlm.nih.gov/15273677/'
  },

  {
    category: 'Technology',
    label: 'Digital blinking',
    value: '22 → 7',
    radius: 110,
    color: '#C9BFD4',
    description:
      'One study measured a reduction from 22 blinks per minute at rest to seven during computer work.',
    source:
      'https://bmjophth.bmj.com/content/3/1/e000146'
  },

  {
    category: 'Technology',
    label: 'Internet bots',
    value: '51%',
    radius: 130,
    color: '#C9BFD4',
    description:
      'Automated traffic represented 51% of web traffic in 2024, according to Imperva.',
    source:
      'https://www.imperva.com/resources/reports/2025-Bad-Bot-Report.pdf'
  },

  {
    category: 'Technology',
    label: 'Email spam',
    value: '45%',
    radius: 100,
    color: '#C9BFD4',
    description:
      'Kaspersky estimated that approximately 45% of global email traffic was spam in 2025.',
    source:
      'https://securelist.com/spam-and-phishing-report-2025/118785/'
  }
];


function RoseChart() {

  /* REACT STATE */

  const [active, setActive] = useState(null);


  /* CONNECT GSAP ANIMATION */

  const roseRef = useRef(null);

  useRoseAnimation(roseRef);


  /* GEOMETRY */

  const cx = 180;
  const cy = 150;

  const angle = (2 * Math.PI) / statistics.length;


  /* CREATE RADIAL SECTORS */

  function createSector(radius, index) {

    const start =
      index * angle - Math.PI / 2;

    const end = start + angle;

    const x1 =
      cx + radius * Math.cos(start);

    const y1 =
      cy + radius * Math.sin(start);

    const x2 =
      cx + radius * Math.cos(end);

    const y2 =
      cy + radius * Math.sin(end);

    return `
      M ${cx} ${cy}
      L ${x1} ${y1}
      A ${radius} ${radius} 0 0 1 ${x2} ${y2}
      Z
    `;
  }


  /* SELECTED STATISTIC */

  const selectedStat =
    active !== null ? statistics[active] : null;

  const selectedAngle =
    active !== null
      ? (active + 0.5) * angle - Math.PI / 2
      : 0;


  /* FLOATING NOTE POSITION */

  const noteX = selectedStat
    ? cx + (selectedStat.radius + 18)
      * Math.cos(selectedAngle)
    : cx;

  const noteY = selectedStat
    ? cy + (selectedStat.radius + 18)
      * Math.sin(selectedAngle)
    : cy;

  const noteSide =
    Math.cos(selectedAngle) < 0
      ? 'left'
      : 'right';


  return (

    <div className="rose-container" ref={roseRef}>


      {/* HEADING */}

      <div className="rose-heading">

        <h2>
          A few of my favorite statistics
        </h2>

        <span
          className="rose-arrow"
          aria-hidden="true"
        >
          ↓
        </span>

      </div>


      {/* FLOWER STAGE */}

      <div className="rose-stage">

        <svg
          viewBox="0 0 360 450"
          className="botanical-rose"
          aria-label="An interactive flower of statistical curiosities"
        >


          {/* STEM */}

          <path
            className="flower-stem"
            d="M180 150 C210 249 143 331 184 440"
            fill="none"
            stroke="#526B42"
            strokeWidth="2"
          />


          {/* LEFT LEAF */}

          <path
            className="flower-leaf"
            d="M176 366
               C109 364 63 314 48 268
               C108 268 159 310 176 366"
            fill="#A3AF80"
            stroke="#526B42"
            strokeWidth="0.8"
          />


          {/* RIGHT LEAF */}

          <path
            className="flower-leaf"
            d="M178 312
               C225 239 294 237 318 246
               C292 305 239 332 178 312"
            fill="#A3AF80"
            stroke="#526B42"
            strokeWidth="0.8"
          />


          {/* MAIN LEAF VEINS */}

          <path
            className="leaf-veins"
            d="M176 366 Q112 307 48 268
               M178 312 Q253 285 318 246"
            fill="none"
            stroke="#526B42"
            strokeWidth="0.8"
          />


          {/* SMALLER LEAF VEINS */}

          <g
            className="leaf-veins"
            fill="none"
            stroke="#526B42"
            strokeWidth="0.5"
            opacity="0.7"
          >

            <path d="M80 290 L76 274" />
            <path d="M80 290 L62 300" />

            <path d="M110 318 L107 291" />
            <path d="M110 318 L87 323" />

            <path d="M140 340 L137 317" />
            <path d="M140 340 L116 345" />

            <path d="M220 297 L237 267" />
            <path d="M220 297 L247 313" />

            <path d="M260 280 L273 253" />
            <path d="M260 280 L285 292" />

          </g>


          {/* SCIENTIFIC CONSTRUCTION CIRCLES */}

          {[35, 70, 105, 140].map(radius => (

            <circle
              key={radius}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke="#897B61"
              strokeWidth="0.5"
              strokeDasharray="3 3"
            />

          ))}


          {/* STATISTICAL PETALS */}

          {statistics.map((stat, index) => {

            const direction =
              (index + 0.5) * angle - Math.PI / 2;

            return (

              <g
                key={index}

                className={`rose-petal ${
                  active === index ? 'active' : ''
                }`}

                style={{
                  '--move-x':
                    `${12 * Math.cos(direction)}px`,

                  '--move-y':
                    `${12 * Math.sin(direction)}px`
                }}

                onPointerEnter={() =>
                  setActive(index)
                }

                onClick={() =>
                  setActive(index)
                }

                onFocus={() =>
                  setActive(index)
                }

                onKeyDown={(event) => {

                  if (
                    event.key === 'Enter' ||
                    event.key === ' '
                  ) {
                    event.preventDefault();
                    setActive(index);
                  }

                }}

                tabIndex={0}
                role="button"
                aria-pressed={active === index}

                aria-label={
                  `${stat.label}: ${stat.value}`
                }
              >


                {/* STATIONARY HOVER AREA */}

                <path
                  d={createSector(stat.radius, index)}
                  fill="transparent"
                  stroke="none"
                  pointerEvents="all"
                />


                {/* VISIBLE ANIMATED PETAL */}

                <path
                  className="rose-petal-shape"
                  d={createSector(stat.radius, index)}
                  fill={stat.color}
                  pointerEvents="none"
                />

              </g>

            );
          })}


          {/* FLOWER CENTRE */}

          <circle
            cx={cx}
            cy={cy}
            r="15"
            fill="#E3D3B4"
            stroke="#897B61"
            strokeWidth="0.8"
            pointerEvents="none"
          />

        </svg>


        {/* FLOATING STATISTICAL ANNOTATION */}

        <div
          className="annotation-layer"
          aria-live="polite"
        >

          {selectedStat && (

            <div

              key={active}

              className={
                `floating-note note-${noteSide}`
              }

              style={{
                '--note-x':
                  `${noteX / 360 * 100}%`,

                '--note-y':
                  `${noteY / 450 * 100}%`
              }}
            >

              <span className="stat-category">
                {selectedStat.category}
              </span>

              <h3>
                {selectedStat.value}
              </h3>

              <h4>
                {selectedStat.label}
              </h4>

              <p>
                {selectedStat.description}
              </p>

              <a
                href={selectedStat.source}
                target="_blank"
                rel="noreferrer"
              >
                View source ↗
              </a>

            </div>

          )}

        </div>

      </div>


      {/* COLOR LEGEND */}

      <div className="rose-legend">

        <span>
          <i style={{ background: '#ADC4B6' }} />
          Ecology
        </span>

        <span>
          <i style={{ background: '#D6A2B1' }} />
          Health & Biology
        </span>

        <span>
          <i style={{ background: '#C9BFD4' }} />
          Technology
        </span>

      </div>

    </div>

  );
}

export default RoseChart;