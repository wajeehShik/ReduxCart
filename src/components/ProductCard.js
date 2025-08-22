import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import Swal from "sweetalert2";

const translations = {
  en: { add: "Add to Cart", price: "Price" },
  ar: { add: "أضف للسلة", price: "السعر" },
};

const ProductCard = ({ product, onLoad }) => {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);
  const language = useSelector(state => state.language);
  const t = translations[language];

  const inCart = cart.find(item => item.id === product.id)?.quantity || 0;

  const handleAdd = () => {
    dispatch(addToCart(product));
    Swal.fire({
      icon: 'success',
      title: '✔',
      text: `${product.name[language]} ${t.add}`,
      timer: 1200,
      showConfirmButton: false
    });
  };

  return (
    <div className="card m-2 shadow-sm" style={{ width:"18rem", borderRadius:"15px" }}>
      <img src={`https://picsum.photos/300/200?random=${product.id}`} className="card-img-top" alt={product.name[language]} style={{ borderRadius:"15px 15px 0 0", height:"200px", objectFit:"cover" }} onLoad={onLoad} />
      <div className="card-body text-center position-relative">
        {inCart > 0 && <span className="badge bg-success position-absolute top-0 start-100 translate-middle">{inCart}</span>}
        <h5 className="card-title">{product.name[language]}</h5>
        <p className="card-text">{t.price}: ${product.price}</p>
        <button className="btn btn-primary w-100" onClick={handleAdd}>{t.add}</button>
      </div>
    </div>
  );
};

export default ProductCard;
