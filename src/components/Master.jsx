import { Link } from "react-router-dom"
import "../components/styles.css"

function Master(){
    return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home"> Home</Link>
        <Link to="/about" state={{course:"CSE"}}>About</Link>
        <Link to="/ContectUs">ContectUs</Link>
        <br></br>
        
        </div>
        <h1>Welcome to the Master's class</h1>        
        </>
    )
}

export default Master