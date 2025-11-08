import React, {useState} from "react";
import "./Quantity.css"

function Quantity(props) {
    

    return (
        <div className="qty-container">
            <button onClick={props.increment} className="btn">+</button>
            <p>{props.quantity}</p>
            {props.quantity < 1 ? 
            <button onClick={props.decrement} disabled className="btn">−</button> 
            : <button className="btn" onClick={props.decrement}>-</button>}
        </div>
    )
}

export default Quantity;