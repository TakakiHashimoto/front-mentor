import React from "react";
import Logo from "./Logo";
import "./Describe.css";

function Describe(){
    return(
    <div>
        <span>sneaker company</span>
        <h3 className="bold-text">Fall Limited Edition Sneakers</h3>
        <p className="grey-text">
            These low-profile sneakers are your perfect casual wear companion. Featuring a 
            durable rubber outer sole, they’ll withstand everything the weather can offer.
        </p>
    </div>
    )
}

export default Describe;