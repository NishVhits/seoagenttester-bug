import SEO from "../components/SEO";

export default function About() {

  return (

    <>

      <SEO
        title="About SEO Demo Company | Expert Web Development & SEO"
        description="Learn about our company, mission and experienced team."
        canonical="http://localhost:5173/about"
      />

      <section>

        <div className="container">

          <h1>About Our Company</h1>

          <p>
            SEO Demo Company was established to help
            businesses create high-performing websites
            with excellent search engine visibility.
          </p>

          <img
            src="/images/about.jpg"
            alt="Office team discussing SEO strategy"
          />

        </div>

      </section>

      <section>

        <div className="container">

          <h2>Our Mission</h2>

          <p>
            We believe every business deserves a website
            that loads quickly, is accessible, ranks well
            on search engines and provides an excellent
            experience for visitors.
          </p>

        </div>

      </section>

      <section>

        <div className="container">

          <h2>Our Values</h2>

          <div className="grid">

            <div className="card">

              <h3>Quality</h3>

              <p>
                We focus on clean code and best practices.
              </p>

            </div>

            <div className="card">

              <h3>Innovation</h3>

              <p>
                AI-powered development solutions.
              </p>

            </div>

            <div className="card">

              <h3>Transparency</h3>

              <p>
                Clear communication with every client.
              </p>

            </div>

          </div>

        </div>

      </section>
<section>

<div className="container">

<h2>Frequently Asked Questions</h2>

<h3>How long does SEO take?</h3>

<p>
SEO generally takes between three and six months depending on competition.
</p>

<h3>Do you build React websites?</h3>

<p>
Yes. We specialise in modern React and Next.js applications.
</p>

<h3>Can AI improve SEO?</h3>

<p>
AI helps identify technical issues, generate content ideas and automate optimisation tasks.
</p>

</div>

</section>s
    </>

  );

}