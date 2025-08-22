import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart, increaseQuantity, decreaseQuantity } from "../redux/slices/cartSlice";
import Swal from "sweetalert2";

const translations = {
  en: { price: "Price", empty: "Your cart is empty", total: "Total", remove: "Remove", clear: "Clear Cart" },
  ar: { price: "السعر", empty: "سلتك فارغة", total: "المجموع", remove: "حذف", clear: "تفريغ السلة" },
};

const Cart = () => {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);
  const language = useSelector(state => state.language);
  const t = translations[language];
  const [loading, setLoading] = useState(true);

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  useEffect(() => setTimeout(() => setLoading(false), 1000), []);

  const handleRemove = (id, name) => {
    Swal.fire({ title:`${t.remove} ${name}?`, icon:'warning', showCancelButton:true, confirmButtonText:'Yes', cancelButtonText:'No' })
      .then(result => result.isConfirmed && dispatch(removeFromCart(id)));
  };

  const handleClear = () => {
    Swal.fire({ title: t.clear+"?", icon:'warning', showCancelButton:true, confirmButtonText:'Yes', cancelButtonText:'No' })
      .then(result => result.isConfirmed && dispatch(clearCart()));
  };

  if(loading) return (
    <div className="container mt-5">
      <h2 className="mb-4 placeholder-glow"><span className="placeholder col-4"></span></h2>
      {Array.from({length:3}).map((_,i)=>(
        <div key={i} className="card shadow-sm p-3 mb-3">
          <div className="d-flex align-items-center">
            <div className="placeholder rounded me-3" style={{width:"100px", height:"100px"}}></div>
            <div className="flex-grow-1">
              <h5 className="placeholder col-6"></h5>
              <p className="placeholder col-4"></p>
              <div className="d-flex">
                <span className="placeholder btn btn-success me-2 col-1"></span>
                <span className="placeholder btn btn-warning me-2 col-1"></span>
                <span className="placeholder btn btn-danger col-2"></span>
              </div>
            </div>
            <div className="placeholder col-2"></div>
          </div>
        </div>
      ))}
    </div>
  );

  if(cart.length===0) return <div className="container mt-5 text-center"><h2>{t.empty}</h2></div>;

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">{language==="en"?"Cart":"السلة"}</h2>
      <div className="row">
        {cart.map(item=>(
          <div key={item.id} className="col-12 mb-3">
            <div className="card shadow-sm p-3 d-flex flex-row align-items-center cart-item">
              <img src={`https://picsum.photos/100/100?random=${item.id}`} alt={item.name[language]} className="rounded me-3" style={{width:"100px", height:"100px", objectFit:"cover"}} />
              <div className="flex-grow-1">
                <h5 className="mb-1">{item.name[language]}</h5>
                <p className="mb-1">{t.price}: ${item.price}</p>
                <div className="d-flex align-items-center">
                  <button className="btn btn-success btn-sm me-2" onClick={()=>dispatch(increaseQuantity(item.id))}>+</button>
                  <span className="mx-2">{item.quantity}</span>
                  <button className="btn btn-warning btn-sm me-2" onClick={()=>dispatch(decreaseQuantity(item.id))}>-</button>
                  <button className="btn btn-danger btn-sm" onClick={()=>handleRemove(item.id,item.name[language])}>{t.remove}</button>
                </div>
              </div>
              <div className="ms-3 fw-bold">${item.price*item.quantity}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="card shadow-sm p-3 mt-4 d-flex justify-content-between align-items-center">
        <h4>{t.total}: ${totalPrice}</h4>
        <button className="btn btn-secondary" onClick={handleClear}>{t.clear}</button>
      </div>
    </div>
  );
};

export default Cart;
