import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function useRoseAnimation(roseRef) {

  useGSAP(() => {

    const svg = roseRef.current.querySelector('svg');

    const stem = svg.querySelector('.flower-stem');

    const leaves = svg.querySelectorAll('.flower-leaf');

    const veins = svg.querySelectorAll('.leaf-veins');

    const circles = svg.querySelectorAll(
      'circle[stroke-dasharray]'
    );

    const petals = svg.querySelectorAll('.rose-petal');

    const center = svg.querySelector('circle:last-child');

    const stemLength = stem.getTotalLength();

    const media = gsap.matchMedia();

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {

        const timeline = gsap.timeline({
          defaults: {
            ease: 'power2.out'
          }
        });


        /* 1. DRAW THE STEM */

        timeline.fromTo(
          stem,
          {
            strokeDasharray: `${stemLength} ${stemLength}`,
            strokeDashoffset: -stemLength
          },
          {
            strokeDashoffset: 0,
            duration: 1.2,
            ease: 'power1.inOut'
          }
        );


        /* 2. UNFURL THE LEFT LEAF */

        timeline.fromTo(
          leaves[0],
          {
            scale: 0,
            opacity: 0,
            svgOrigin: '176 366'
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6
          },
          '-=0.4'
        );


        /* 3. UNFURL THE RIGHT LEAF */

        timeline.fromTo(
          leaves[1],
          {
            scale: 0,
            opacity: 0,
            svgOrigin: '178 312'
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6
          },
          '-=0.35'
        );


        /* 4. REVEAL LEAF DETAILS */

        timeline.fromTo(
          veins,
          {
            opacity: 0
          },
          {
            opacity: 1,
            duration: 0.4
          },
          '-=0.1'
        );


        /* 5. REVEAL CONSTRUCTION CIRCLES */

        timeline.fromTo(
          circles,
          {
            opacity: 0,
            scale: 0.8,
            svgOrigin: '180 150'
          },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.08
          },
          '-=0.3'
        );


        /* 6. BLOOM THE PETALS */

        timeline.fromTo(
          petals,
          {
            scale: 0,
            opacity: 0,
            svgOrigin: '180 150'
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'back.out(1.15)'
          },
          '-=0.3'
        );


        /* 7. REVEAL THE FLOWER CENTRE */

        timeline.fromTo(
          center,
          {
            scale: 0,
            opacity: 0,
            svgOrigin: '180 150'
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4
          },
          '-=0.3'
        );

      }
    );

    return () => media.revert();

  }, {
    scope: roseRef
  });

}