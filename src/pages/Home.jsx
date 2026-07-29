import SEO from "../components/SEO";
import { Link } from "react-router-dom";

export default function Home() {

  return (

    <>

      <SEO
        title="SEO Demo Company: Web Development & AI Marketing Services"
        description="Professional web development, SEO services and AI solutions."
        canonical="http://localhost:5173"
      />

      <section className="hero">

        <div className="container">

          <h1>Welcome to SEO Demo Company</h1>

          <p>
            We help businesses grow online with modern web
            development, AI automation, SEO optimisation and
            digital marketing strategies.
          </p>

          <Link
            className="btn"
            to="/services"
          >
            Explore Services
          </Link>

        </div>

      </section>

      <section>

        <div className="container">

          <h2>Why Choose Us?</h2>

          <div className="grid">

            <div className="card">

              <h3>Modern Websites</h3>

              <p>
                Responsive websites built using the latest
                technologies.
              </p>

            </div>

            <div className="card">

              <h3>SEO Experts</h3>

              <p>
                Improve rankings with technical SEO and
                content optimisation.
              </p>

            </div>

            <div className="card">

              <h3>AI Solutions</h3>

              <p>
                Automate workflows using artificial
                intelligence.
              </p>

            </div>

          </div>

        </div>

      </section>

      <section>

        <div className="container">

          <h2>Our Mission</h2>
<p>

Learn more about web standards from

<a
href="https://developer.mozilla.org/"
target="_blank"
rel="noopener noreferrer"
>

MDN Web Docs

</a>

</p>
          <p>
            Our mission is to deliver fast, scalable and
            SEO-friendly websites that help organisations
            increase traffic, improve user experience and
            generate more leads.
          </p>

          <img
            src="/images/hero.jpg"
            alt="Professional SEO team working together"
          />

        </div>

      </section>

    </>

  );

}