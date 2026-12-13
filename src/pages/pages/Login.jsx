import React from 'react';
import './CSS/login.css'

const Login = () => {
    return (
        <div className='login'>
            <div className="login-container">
                <h1>Sign up</h1>
                <div className='login-field'>
                    <b>Username</b>
                    <input type="text" placeholder='Enter your name' />
                    <b>Email Address</b>
                    <input type="email" placeholder='Enter your Email Address' />
                    <b>Password</b>
                    <input type="pasword" placeholder='Enter your Password'/>
                </div>
                <button>Continue</button>
                <p className="login-login">
                    Already have an Account??
                    <span> Login here </span>
                </p>
                <div className="login-agree">
                    <input type="checkbox" name='' id='' />
                    <p>By continuing , i agree to the terms of use & privacy policy.</p>
                </div>
            </div>
        </div>
    );
}

export default Login;
