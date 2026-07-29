import { Link } from "react-router-dom";

export default function Footer() {

  return (

    <footer>

      <div className="container">

        <h3>SEO Demo Company</h3>

        <p>
          Demo website created for AI SEO testing.
        </p>

        <p>

          <Link to="/">Home</Link> |

          <Link to="/about"> About</Link> |

          <Link to="/services"> Services</Link> |

          <Link to="/blog"> Blog</Link> |

          <Link to="/contact"> Contact</Link>

        </p>

        <p>
          © 2026 SEO Demo Company
        </p>

      </div>

    </footer>

  );

}