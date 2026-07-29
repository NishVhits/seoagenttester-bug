import SEO from "../components/SEO";

export default function Contact() {

  return (

    <>

      <SEO
        title="Contact SEO Demo Company"
        canonical="http://localhost:5173contact"
      />

      <section>

        <div className="container">

          <h1>Contact Us</h1>

          <p>
            We'd love to hear from you.
          </p>

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Email"
            />

            <textarea
              rows="6"
              placeholder="Message"
            />

            <button>

              Send Message

            </button>

          </form>

        </div>

      </section>

    </>

  );

}