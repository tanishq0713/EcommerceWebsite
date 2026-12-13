import React from 'react';
import hand_icon from '../Assets/Frontend_Assets/hand_icon.png'
import hero_image from '../Assets/Frontend_Assets/hero_image.png'
import background_img from '../Assets/Frontend_Assets/background_img.jpg'
import './Hero.css'



const Hero = () => {
    return (
        <div className='hero'>
            
            <div className='hero-left' >
                <h2 >NEW ARRIVALS HERE</h2>
                <div>
                    <p >New Collections here</p>
                    <div className="hero-hand-icon">
                        <img src={hand_icon} alt="" />
                    </div>
                </div>
                <p >Collection Available </p>
                <p >for everyone</p>
            </div>

            <div className='hero-right'>
                <img src={hero_image} alt="" />
            </div>
            <div className='hero-latest-btn'>
                <p>LATEST's COLLECTIONS</p>
            </div>
        </div>
    );
}

export default Hero;
