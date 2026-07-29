import { Link } from "react-router-dom";

export default function NotFound(){

return(

<section>

<div className="container">

<h1>404</h1>

<p>

Sorry, the page you're looking for doesn't exist.

</p>

<Link className="btn" to="/">

Go Home

</Link>

</div>

</section>

);

}