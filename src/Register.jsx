import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

function Register(){
    const navigate=useNavigate()
    function rew(){
        navigate('/login')
    }
    return(
        <div>
            <form onSubmit={rew}>
                <input placeholder="nombre" required/>
                <input placeholder="email" required/>
                <input placeholder="password" required/>
                <button type="submit">Crear cuenta</button>
            </form>
            <Link to='/login'>¿ya tienes cuenta?</Link>
        </div>
    )
}
export default Register