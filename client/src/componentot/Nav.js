import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { removeToken } from '../feature/auth/authSlice';
import { Button } from 'primereact/button';
import { TabMenu } from 'primereact/tabmenu';
import apiSlice from '../app/apiSlice';
import SideCart from '../feature/basket/SideCart';
import '../index.css'; 


const Nav = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { isUserLoggedIn } = useSelector((state) => state.auth);
    const user=useSelector((state)=>state.auth.user)

    const handleLogoutClick = () => {
        dispatch(removeToken());
        dispatch(apiSlice.util.resetApiState());
        navigate("/");
    };

    const items = [
        { label: 'בית', command: () => navigate('/') },
        { label: 'GIRLS', command: () => navigate('/product/Girls') },
        { label: 'BOYS', command: () => navigate('/product/Boys') },
        { label: 'BABY', command: () => navigate('/product/Baby') },
        { label: 'נשים', command: () => navigate('/product/Women') },
        { label: 'גרביים וגרביונים', command: () => navigate('/product/Socks') },
        { label: 'אירועים', command: () => navigate('/product/Events') },
        { label: 'מארזי לידה', command: () => navigate('/product/Birth Package') },
        { label: '★ מיוחדים ★', command: () => navigate('/product/special') },
        { label: 'login', command: () => navigate('/login') },
        { label: 'register', command: () => navigate('/register') },
    ];

    return (
        <div className="navbar-container">
            <div className="navbar-top">
                <div className="logo">
                    <img src="/title.webp" alt="לוגו" />
                </div>

                <div className="navbar-icons">
                    {/* <i className="pi pi-search"></i> */}
                    {/* <i className="pi pi-shopping-bag"></i> */} 
                    {isUserLoggedIn && <SideCart />}
                    {isUserLoggedIn && <Button label=""   icon="pi pi-sign-out"   className="p-button-danger"  onClick={handleLogoutClick} />}
                    { user?.standing === "Admin" && <Button label=" manager"   className="p-button-danger" onClick={()=>navigate("/allProducts")} />}

                </div>
                {/* <div className="navbar-auth">
            </div> */}
            </div>

            <div className="navbar-menu">
                <TabMenu model={items} />
            </div>

           
        </div>
    );
};

export default Nav;

