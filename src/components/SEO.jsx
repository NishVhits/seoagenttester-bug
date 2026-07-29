import { Helmet } from "react-helmet-async";

export default function SEO({
  title,
  description,
  canonical
}) {

  return (

    <Helmet>

      <title>{title}</title>

      <meta
        name="description"
        content={description}
      />

      <meta
        property="og:title"
        content={title}
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:image"
        content="/images/hero.jpg"
      />

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <link
        rel="canonical"
        href={canonical}
      />

    </Helmet>

  );

}