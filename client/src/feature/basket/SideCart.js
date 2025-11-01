
import React, { useState } from 'react';
import { Sidebar } from 'primereact/sidebar';
import { Button } from 'primereact/button';
import Basket from './Basket';

const SideCart=()=> {
    const [visible, setVisible] = useState(false);

    return (
        <div className="card flex justify-content-center">
            <Sidebar visible={visible} onHide={() => setVisible(false)} className="w-full md:w-20rem lg:w-30rem">
                <Basket></Basket>
            </Sidebar>
            <Button className='cart' icon="pi pi-shopping-bag" onClick={() => setVisible(true)} />
        </div>
    )
}
        
export default SideCart;