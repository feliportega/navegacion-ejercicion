import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

function Login(){
    const navigate=useNavigate()
    function lev(){
        navigate('/products')
    }
    return(
        <div>
           <form onSubmit={lev}>
            <input placeholder="ingrese correo" required/>
            <input placeholder="ingrese password" required/>
            <button type="submit">ingresar</button>
           </form>
           <Link to='/register'>¿no tines cuenta?</Link>

        </div>
    )
}
export default Login