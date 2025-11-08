import React from "react";
import "./Modal.css"


// const images = [
//     {id:1, url:"/images/image-product-1.jpg"}, 
//     {id:2, url:"/images/image-product-2.jpg"}, 
//     {id:3, url:"/images/image-product-3.jpg"}, 
//     {id:4, url:"/images/image-product-4.jpg"},
// ]

function Modal(props){
    const nextId = props.imageUrl.id === props.images.length ? 1 : props.imageUrl.id + 1;
    const prevId = props.imageUrl.id === 1 ? props.images.length : props.imageUrl.id - 1;
    return (
        <div className="modal-wrapper">
            <div className="modal-box">
                <button className="close-btn" onClick={props.onClose}>×</button>
                <div>
                    <button onClick={() => {
                        props.onSelect(prevId)
                    }}><img src="images/icon-previous.svg" className="small-icon move-btn to-left"/></button>
                    <img src={props.imageUrl.url} className="main-image" onClick={props.onShowModal}/>
                    <button onClick={() => {
                        props.onSelect(nextId)
                    }}><img src="images/icon-next.svg" className="small-icon move-btn to-right"/></button>
                </div>

                <div className="modal-thumbs">
                        {props.images.map(image => (
                            <img 
                                key={image.id}
                                src={image.url}
                                className="thum"
                                onClick={() => props.onSelect(image.id)}
                            />
                        ))}
                </div>
            </div>
        </div>
    )
}

export default Modal;