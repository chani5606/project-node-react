import './App.css';
import {BrowserRouter as Router,Routes,Route} from "react-router-dom"
import Layout from './componentot/Layot';
import ProductsList from './feature/products/ProductList';
import Register from './feature/auth/Register';
import Nav from './componentot/Nav';
import Login from './feature/auth/Login';
import {jwtDecode} from "jwt-decode"
import ProductListManager from './feature/products/ProductListManager';
import { useSelector } from 'react-redux';
import Home from './componentot/Home';
import Product from './feature/products/Product';
import ProductDetail from './feature/products/ProductDetail';
import Contact from './feature/footer/Contact';

function App() {
const user=useSelector((state)=>state.auth.user)

  return (
    <div className="App"> 
          

    <Router> 
      <Routes>
           <Route path='/' element={<Layout></Layout>}>
           <Route path='/' element={<Home></Home>}></Route>
           <Route path='/product/:category' element={<Product></Product>}></Route>
           <Route path='/productDetail/:id' element={<ProductDetail></ProductDetail>}></Route>
           <Route path='/allProducts' element={ user?.standing === "Admin" ? (<ProductListManager />) :(<ProductsList />)}></Route>
           <Route path='/register' element={<Register></Register>}></Route>
           <Route path='/login' element={<Login></Login>}></Route>
           <Route path="/contact" element={<Contact />} />

          </Route>
      </Routes>
    </Router>
    </div>
  );
}

export default App;
