import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

import logo from '../Assets/Frontend_Assets/logo.png';
import cart_icon from '../Assets/Frontend_Assets/cart_icon.png';

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const [bar, setBar] = useState("shop");

  


  return (
    <div className='navbar'>
      <div className='nav-logo'>
        <img src={logo} alt="Logo" />
        <p>SHOPIFY</p>
      </div>

      <ul className='nav-menu'>
        <Link to='/' style={{ textDecoration: 'none', color: 'black' }}>
        <li
          className='border'
          onClick={() => {setBar("shop"); }}
          onMouseOver={() => {setMenu("shop")}}
        >
          
            Shop
         
          {bar === "shop" && <hr style={{ border: '0', width: '80%', height: '2px', borderRadius: '10px', backgroundColor: 'cyan' }} />}
          {menu === "shop" && <hr style={{ border: '0', width: '80%', height: '2px', borderRadius: '10px', backgroundColor: 'red' }} />}
        </li>
         </Link>

      <Link to='/mens' style={{ textDecoration: 'none', color: 'black' }}>
        <li
          className='border'
          
          onClick={() => {setBar("Mens"); }}
          onMouseOver={() => {setMenu("Mens")}}
        
        >
          
            Mens
         
          {bar === "Mens" && <hr style={{ border: '0', width: '80%', height: '2px', borderRadius: '10px', backgroundColor: 'cyan' }} />}
          {menu === "Mens" && <hr style={{ border: '0', width: '80%', height: '2px', borderRadius: '10px', backgroundColor: 'red' }} />}
        </li>
         </Link>

         <Link to='/womens' style={{ textDecoration: 'none', color: 'black' }}>
        <li
          className='border'
          
          onClick={() => {setBar("Womens"); }}
          onMouseOver={() => {setMenu("Womens")}}
        >
         
            Womens
          
          {bar === "Womens" && <hr style={{ border: '0', width: '80%', height: '2px', borderRadius: '10px', backgroundColor: 'cyan' }} />}
          {menu === "Womens" && <hr style={{ border: '0', width: '80%', height: '2px', borderRadius: '10px', backgroundColor: 'red' }} />}
        </li>
        </Link>

        <Link to='/kids' style={{ textDecoration: 'none', color: 'black' }}>
        <li
          className='border'
        
          onClick={() => {setBar("Kids"); }}
          onMouseOver={() => {setMenu("Kids")}}
        >
          
            Kids
          
          {bar === "Kids" && <hr style={{ border: '0', width: '80%', height: '2px', borderRadius: '10px', backgroundColor: 'cyan' }} />}
          {menu === "Kids" && <hr style={{ border: '0', width: '80%', height: '2px', borderRadius: '10px', backgroundColor: 'red' }} />}
        </li>
        </Link>
      </ul>

      <div className="nav-login-cart">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/cart">
          <img src={cart_icon} alt="Cart" />
        </Link>
        <div className='nav-cart-count'>0</div>
      </div>
    </div>
  );
};

export default Navbar;
