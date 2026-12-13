import React from 'react';
import './Newsletter.css';

const Newsletter = () => {
  return (
    <div className='newsletter'>
      <h1>Get Exclusive Offers On Your Email</h1>
      <p>Subscribe to our Newsletter and Stay Updated</p>
      <div className='newsletter-box'>
        <input type="email" placeholder='Enter Your Email' />
        <button>Subscribe Now</button>
      </div>
    </div>
  );
}

export default Newsletter;
