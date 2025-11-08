import React from "react";
import "./CartContent.css"

function CartContent(props) {
    return (
        <div className="cart-container">
            {/* <div className="cart-card"> */}
                <p>Cart</p>
                {props.cartItem.length > 0?
                    props.cartItem.map((item) => {
                    return (
                        <>
                    <div className="cart-des">
                        <img src={item.url} className="cart-icon"/>
                        <div >
                            <p className="no-margin">{item.description}</p>
                            <div className="price-container">
                                <span className="margin">{item.price}</span>
                                <span className="small-text">X</span> 
                                <span>{item.quantity}</span>
                                <span className="left-gap">${parseFloat(item.price.replace("$","")) * parseFloat(item.quantity)}</span>
                            </div>
                        </div>
                        <button onClick={() => {
                            props.onDelete(item.id);
                        }}><img src="/images/icon-delete.svg" className="delete-icon small-icon"/>
                        </button>
                    </div>
                    <button className="checkout-btn">Check out</button>
                    </>
                    )
                }):<p>No items to show</p>}
                {/* <button className="checkout-btn">Check out</button> */}
            {/* </div> */}
        </div>
    )
}

export default CartContent;