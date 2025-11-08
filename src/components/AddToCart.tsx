import React from "react";
import "./AddToCart.css"


function AddToCart(props) {
    return (
        <div className="addcart-container">
            <button className="addcart-btn" onClick={() => {
                props.onAdd(props.addItem);
            }}><img src="/images/icon-cart.svg" className="small-icon" />Add to Cart</button>
        </div>
    )
}

export default AddToCart;