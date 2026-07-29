import SEO from "../components/SEO";

const blogs = [
  {
    title: "10 SEO Tips for Beginners",
    summary:
      "Learn the most important SEO practices every beginner should know."
  },
  {
    title: "React SEO Best Practices",
    summary:
      "How React applications can rank well on Google."
  },
  {
    title: "AI is Transforming Search",
    summary:
      "Artificial Intelligence is changing how search engines work."
  },
  {
    title: "Importance of Sitemap.xml",
    summary:
      "Why every website should have a sitemap."
  },
  {
    title: "Core Web Vitals Explained",
    summary:
      "Understand loading performance and user experience."
  }
];

export default function Blog() {

  return (

    <>

      <SEO
        title="SEO Demo Company: Web Development & AI Marketing Services"
        description="Blog articles about SEO and web development."
        canonical="http://localhost:5173/blog"
      />

      <section>

        <div className="container">

          <h1>Our Blog</h1>

          {blogs.map((blog,index)=>(

            <article
              className="card"
              key={index}
              style={{marginBottom:"20px"}}
            >

              <h2>{blog.title}</h2>

              <p>{blog.summary}</p>

              <a href="/blog/sample-post">
                Read More
              </a>
<p>

SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO SEO.

</p>
            </article>

          ))}

        </div>

      </section>

    </>

  );

}