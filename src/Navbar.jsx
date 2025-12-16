import { Link } from "react-router-dom"

function Navbar(){
    return(
        <div>
            <div className="nav"></div>
            <Link to='/'>home</Link>
            <Link to='/products'>products</Link>
            <Link to='/cart'>cart</Link>
            <Link to='/login'>login</Link>
        </div>
    )
}
export default Navbar