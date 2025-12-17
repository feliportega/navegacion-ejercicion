
import { useNavigate } from "react-router-dom"
import comida from "./Comida"
import Navbar from "./Navbar"
import ProductDetail from "./ProductDetail"

function Products(){
    
    const navigate = useNavigate()
    
    return(
        <div className="lis-com">
            <nav><Navbar></Navbar></nav>
            <h2>Productos</h2>
            {comida.map((c)=>(
                <div className="box-c" key={c.id}>
                    <p>{c.nombre}</p>
                    <p>{c.precio}</p>
                    <p>{c.origen}</p>
                    <button className="b-d" onClick={()=>navigate(`/products/${c.id}`)}>Ver detalle</button>
                </div>
                
            ))}
        </div>
    )
}
export default Products