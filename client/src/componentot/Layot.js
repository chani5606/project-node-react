import { Outlet } from "react-router-dom"
import  Nav from "./Nav"
import ProductList from "../feature/products/ProductList"

const Layot=()=>{
    return (
        <>
        <Nav></Nav>
        <div>
            <Outlet></Outlet>
        </div>
        </>
    )
}
export default Layot
