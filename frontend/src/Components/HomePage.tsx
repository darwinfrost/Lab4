import {Link} from "react-router-dom"
export default function HomePage(){
    return <div>
        <h1>Welcome to Home Page</h1>
        <br/>
        <Link to="/login">Login</Link>
        <br/>
        <Link to="/regester">Not a user? Register here!</Link>
    </div>
}