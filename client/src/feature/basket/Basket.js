import React from 'react';
import { DataView } from 'primereact/dataview';
import { classNames } from 'primereact/utils';
import { useGetBasketByIdQuery } from './basketApiSlice';
import { useDeleteBasketMutation } from './basketApiSlice';
import { useCreateBasketMutation } from './basketApiSlice';
import { useState } from 'react';


const Basket = () => {
    const {data: products = [], isLoading,isError,error,refetch,} = useGetBasketByIdQuery();
    const [deleteFunc,{isError2,isSuccess2,isLoading2,data2,error2}]=useDeleteBasketMutation() 
    const [createFunc,{isError3,isSuccess3,isLoading3,data3,error3}]=useCreateBasketMutation()
    // const[count,setCount]=useState(1)

    const addToBasket =  (id, num) => {
        const basket={ productId: id, countProduct: num }
         createFunc(basket);
         refetch(); 
    };
    
    const itemTemplate = (product, index) => {
        if (!product || !product?.productId) return null; 

        return (
            <div className="col-12" key={product?.productId?._id}>
                <div
                    className={classNames(
                        'flex flex-column xl:flex-row xl:align-items-start p-4 gap-4',
                        { 'border-top-1 surface-border': index !== 0 }
                    )}
                >
                    <img
                        className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round"
                        src={product.productId?.productImage}
                        alt={product.productId?.productName}
                    />
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="text-2xl font-bold text-900">
                                {product.productId?.productName}
                            </div>
                            {/* <div className="text-2xl font-bold text-900">
                                כמות: {product?.countProduct}
                            </div> */}
                            <div className="flex align-items-center gap-3">
                                <span className="flex align-items-center gap-2">
                                    <i className="pi pi-tag"></i>
                                    <span className="font-semibold">
                                        {product.productId?.productCategory}
                                    </span>
                                </span>
                            </div>
                        </div>
                        <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                            <span className="text-2xl font-semibold">
                                ₪{product.productId?.productPrice}
                            </span>
                        </div>
                    </div>

                </div>
                <button onClick={()=>deleteFunc({productId:product.productId}) && refetch()} className="add-to-cart-button">להסרת הפריט</button>
                <div className="quantity-selector">
                    <button disabled={product.countProduct <= 1}onClick={() => addToBasket(product.productId, -1)}>-</button>
                    <span>{product.countProduct}</span>
                    <button onClick={() => addToBasket(product.productId, 1)}>+</button>
                </div>

            </div>
        );
    };

    const listTemplate = (items) => {
        if (!items || items.length === 0) return <p>אין מוצרים בעגלה</p>;

        const validItems = items.filter((p) => p.productId !== null); 

        return (
            <div className="grid grid-nogutter">
                {validItems.map((product, index) =>
                    itemTemplate(product, index)
                )}
            </div>
        );
    };

    return (
        <div className="card">
            <DataView value={products} listTemplate={listTemplate} paginator  rows={5} />
        </div>
    );
};

export default Basket;
