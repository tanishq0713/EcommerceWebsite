import React, { useContext, useState } from 'react';
import './Cartitems.css'
import { ShopContext } from '../../Content/ShopContext'
import remove_icon from '../Assets/Frontend_Assets/cart_cross.icon.png'

const Cartitems = () => {

    const{all_product,cartItems,removeFromCart} = useContext(ShopContext);
    return (
        <div className='cartitems'>
            <div className="cartitems-format-main">
                <p> Products</p>
                <p> Title</p>
                <p> Price</p>
                <p> Quantity</p>
                <p> Total</p>
                <p> Remove</p>
            </div>
            <hr />
            {all_product.map((e)=>{
                if(cartItems[e.id]>0){
                    return (<div key={e.id} className="cartitems-format">
                <img src={e.image} alt="" className='carticon-product-icon'/>
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className='cartitems-quantity'>{cartItems[e.id]} </button>
                <p>{e.new_price*cartItems[e.id]}</p>
                <img src={remove_icon} onClick={()=>{removeFromCart(e.id)}} alt="" style={{ cursor:'pointer'}} />
            </div>
                    );

                }
                return null;
            }
            )}
        </div>
    );
}

export default Cartitems;
