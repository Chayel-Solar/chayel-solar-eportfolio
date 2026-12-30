import { Link } from "react-router";

import {
  ArtPage,
  AboutPage,
} from "./CreativePages";

import Experience from "./Experience";
import Writing from "./Writing";


function PortfolioPage({ type }) {

  switch (type) {

    case "art":

      return <ArtPage />;


    case "about":

      return <AboutPage />;


    case "experience":

      return <Experience />;


    case "writing":

      return <Writing />;


    default:

      return (

        <main className="detail-page">

          <Link
            to="/"
            className="back-link"
          >

            ← Home

          </Link>

          <h1>

            Page not found

          </h1>

          <p>

            This page is currently unavailable.

          </p>

        </main>

      );

  }

}

export default PortfolioPage;
export { PortfolioPage, Writing as WritingPage, Experience as ExperiencePage };
