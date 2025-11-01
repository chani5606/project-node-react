import { useParams } from 'react-router-dom';
import { useGetProductQuery } from "./productApiSlice";
import { useCreateBasketMutation, useGetBasketByIdQuery } from '../basket/basketApiSlice';
import { useRef, useState } from 'react';
import { Toast } from 'primereact/toast';

const ProductDetail = () => {
    const[count,setCount]=useState(1)
  const { id } = useParams();
  const { data: products = [], isLoading, isError, error } = useGetProductQuery();
  const [createFunc,{isError3,isSuccess3,isLoading3,data3,error3}]=useCreateBasketMutation()
  const {data:products4=[],isLoading4,isError4,error4,refetch}=useGetBasketByIdQuery()
const toast = useRef(null);

  const foundPrd = products.find(p => p._id === id);

  const addCount=()=>{
    console.log("kol")
    toast.current.show({ severity: 'success', summary: 'Successful', detail: 'the product add to the basket', life: 3000 });

    const basket={productId:id,countProduct:count}
    createFunc(basket)
    refetch()

  }

  return (
    <>
    <Toast ref={toast} />
    <div className="product-detail-container">
      <div className="image-section">
        <img src={foundPrd?.productImage} alt={foundPrd?.productName} />
      </div>

      <div className="info-section">
        <h2 className="product-name">{foundPrd?.productName}</h2>
        <div className="price-line">
          <span className="new-price">{(foundPrd?.productPrice)} ₪</span>
        </div>

  
        <div className="quantity-control">
          <span>כמות</span>
          <div className="quantity-selector">
            <button onClick={()=>  count > 1 && setCount(count-1)}>-</button>
            <span>{count}</span>
            <button onClick={()=>setCount(count+1)}>+</button>
          </div>
        </div>

        <button onClick={()=>addCount()} className="add-to-cart-button">הוספה לסל קניות</button>
      </div>
    </div></>
  );
};

export default ProductDetail;