import { Link,useLocation } from "react-router-dom"
import "../components/styles.css"

function About(){
    const location = useLocation();
    return(
        
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/ContectUs">ContectUs</Link>
        <br></br>
        
        </div>
        <h1>This is About page</h1>
        <p>I am belongs to....{location.state?.course}</p>
        </>
    )
}

export default About