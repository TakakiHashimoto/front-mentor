import React from "react";
import "./Header.css";
import Quantity from "./Quantity";

function Header(props){
    return (
        <header>
            <nav className="nav-var">
                <div className="left-side">
                    <img src="images/logo.svg" className="logo-img"/>
                    <ul>
                        <li>
                            <a href="#">Collections</a>
                        </li>
                        <li>
                            <a href="#">Men</a>
                        </li>
                        <li>
                            <a href="#">Women</a>
                        </li>
                        <li>
                            <a href="#">About</a>
                        </li>
                        <li>
                            <a href="#">Contact</a>
                        </li>
                    </ul>
                </div>
                <div className="right-side">
                    <img src="/images/icon-cart.svg" className="small-icon" onClick={props.onShow}/>
                    <div>
                    {props.quantity.length > 0 && <p className="quantity">{props.quantity.length}</p>}
                    </div>
                    <img src="/images/image-avatar.png" className="avatar"/>
                </div>
            </nav>
        </header>
    );
}

export default Header;