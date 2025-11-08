import React, { useState } from "react";
import Header from "./components/Header";
import Describe from "./components/Describe";
import Price from "./components/Price";
import Quantity from "./components/Quantity";
import AddToCart from "./components/AddToCart";
import Image from "./components/Image";
import ImageButton from "./components/ImageButton";
import CartContent from "./components/CartContent";
import Modal from "./components/Modal";
import "./App.css";

interface AddItem {
    id: number;
    name: string;
    price: string;
    url: string;
    description: string;
    quantity: number;
}

interface imageItem {
    id: number;
    url: string;
}

const products: AddItem[] = [
    {id:1, name:"nike", price: "$111", url:"/images/image-product-1.jpg", description:"Fall Limitted edition sneaker", quantity:0},
    {id:2, name:"new balance", price: "$100", url:"/images/image-product-1.jpg", description:"Fall Limitted edition sneaker", quantity:0},
    {id:3, name:"adidas", price: "$150",url:"/images/image-product-1.jpg", description:"Fall Limitted edition sneaker", quantity:0}
]


const images = [
    {id:1, url:"/images/image-product-1.jpg"}, 
    {id:2, url:"/images/image-product-2.jpg"}, 
    {id:3, url:"/images/image-product-3.jpg"}, 
    {id:4, url:"/images/image-product-4.jpg"},
]

function App(){
    const [cartItem, setCartItem] = useState<AddItem[]>([]);
    const [imageUrl, setImageUrl] = useState("/images/image-product-1.jpg")
    const [quantity, setQuantity] = useState(0);
    const [showCart, setShowCart] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [selectedImage, setSelectedImage] = useState({id:1, url:"/images/image-product-1.jpg"})

    const selectedItem = products[Math.floor(Math.random() * 3)];

    function increment() {
        setQuantity(quantity + 1);
    }

    function decrement() {
        setQuantity(quantity - 1);
    }

    function addToCart(item) {
        setCartItem((prev) => {
            return [
                ...prev,
                {...item, quantity}
            ]
        })
        console.log({cartItem});
    }

    function imageSelect(id) {
        const foundImg = images.find((image) => {
            return image.id === id;
        })
        console.log(foundImg);
        setImageUrl(foundImg.url);
        setSelectedImage(foundImg);
    }

    function deleteCartItem(id) {
        setCartItem((prev) => {
            return prev.filter((item, index) => {
                return id !== item.id;
            })
            }
        )
    }

    function handleShowCart() {
        setShowCart(!showCart);
    }

    function handleModal() {
        setShowModal(true);
    }

    function closeModal() {
        setShowModal(false)
    }

    return(
        <div className="body-container">
            {showModal && <Modal images={images} imageUrl={selectedImage} onSelect={imageSelect} onClose={closeModal}/>}
            <Header quantity={cartItem} onShow={handleShowCart}/>
            {showCart &&
            <CartContent cartItem={cartItem} quantity={quantity} onDelete={deleteCartItem}/>
            }
            <div className="contents">
                <div className="image-section">
                    <Image url={imageUrl} onShowModal={handleModal}/>
                    <div className="thum-container">
                    {images.map((image) => {
                        return (
                        <ImageButton image={image} imageSelect={imageSelect}/>
                        )
                    })}
                    </div>
                </div>

                <div className="right-pane">
                    <Describe />
                    <Price price="$125.00" original_price="$250.00" discount="50%" />
                    <div className="cart-and-quantity">
                        <Quantity increment={increment} decrement={decrement} quantity={quantity}/>
                        <AddToCart onAdd={addToCart} addItem={selectedItem}/>
                    </div>
                </div>
            </div>
         </div>
    )

}

export default App;

