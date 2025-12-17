import { Link } from "react-router-dom"

function Navbar(){
    return(
        <div className="nav-di">
            <nav className="nav">
            <Link to='/'>home</Link>
            <Link to='/products'>products</Link>
            <Link to='/cart'>cart</Link>
            <Link to='/login'>login</Link>
            <Link to='/register'>register</Link>
            </nav>
            
        </div>
    )
}
export default Navbar