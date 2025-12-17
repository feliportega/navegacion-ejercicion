import Navbar from "./Navbar"
import { useParams } from "react-router-dom"
import comida from "./Comida";

function ProductDetail(){

    const {id} = useParams()
    let prodselect = comida.find((p)=>p.id==id)
    

    return(
        <div>
            <nav><Navbar></Navbar></nav>
            <p>id: {id}</p>
            <h2>ProductDetail</h2>
            <h3>{prodselect.origen}</h3>
        </div>
    )
}
export default ProductDetail