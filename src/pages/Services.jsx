import SEO from "../components/SEO";

export default function Services() {
  return (
    <>

      <SEO
        title="Digital Transformation & SEO Services | SEO Demo Company"
        description="Professional SEO, AI Automation, Web Development and Digital Marketing Services."
        canonical="http://localhost:5173/services"
      />

      <section>

        <div className="container">

          <h1>Our Services</h1>

          <p>
            We provide complete digital transformation solutions for businesses of every size.
          </p>

          <div className="grid">

            <div className="card">

              <h2>Website Development</h2>

              <img
                src="/images/services.jpg"
                alt="Website Development"
              />

              <p>
                Fast, secure and SEO-friendly websites built using React, Next.js and modern technologies.
              </p>

            </div>

            <div className="card">

              <h2>Search Engine Optimization</h2>

              <img
                src="/images/seo.jpg"
              />

                <img
src="/images/not-found.jpg"
alt="Broken"
/>

<a href="https://abcdefg123456789.com">

Visit Partner

</a>

<a href="/services">

Click Here

</a>


              <p>
                Technical SEO, content optimization, backlink strategy and performance improvements.
              </p>

            </div>

            <div className="card">

              <h2>AI Automation</h2>

              <img
                src="/images/ai.jpg"
                alt="Artificial Intelligence"
              />

              <p>
                AI chatbots, workflow automation and intelligent business solutions.
              </p>

            </div>

            <div className="card">

              <h2>Digital Marketing</h2>

              <img
                src="/images/marketing.jpg"
                alt="Digital Marketing"
              />

              <p>
                Google Ads, Meta Ads and complete online marketing campaigns.
              </p>
<h1>

Best SEO Company

</h1>
            </div>

          </div>

        </div>

      </section>

    </>
  );
}