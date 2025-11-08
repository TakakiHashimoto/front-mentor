import React from "react";
import "./Price.css";

function Price(props) {
    return (
    <div className="price-contain">
        <div className="discount-and-price">
            <span className="bold-text">{props.price}</span>
            <span className="discount">{props.discount}</span>
        </div>
        <span className="line-through">{props.original_price}</span>
    </div>
)
}

export default Price;

