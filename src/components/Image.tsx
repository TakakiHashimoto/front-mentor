import React from "react";
import "./Image.css"

function Image(props){
    return (
        <div className="main-img">
        <img src={props.url} className="main-image" onClick={props.onShowModal}/>
        </div>
    )
}

export default Image;