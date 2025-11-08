import React from "react";
import "./ImageButton.css"

function ImageButton(props) {
    return (
            <button onClick={() => {
                props.imageSelect(props.image.id);
            }}><img className="thumnail" src={props.image.url}/></button>
        
    )
}

export default ImageButton;