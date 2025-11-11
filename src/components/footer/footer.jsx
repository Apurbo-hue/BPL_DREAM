import React from 'react';
import footer_logo from '../../assets/logo-footer.png'

const Footer = () => {
    return (
        <div className='mx-auto text-center sm:text-left sm:px-50 bg-black'>
            <img className='mx-auto p-6' src={footer_logo} alt="" />
            <div className='sm:flex justify-around text-white'>
                <div className='mb-4'>
                    <h1>About Us</h1>
                    <p>We are a passionate team dedicated to <br /> providing the best services to our customers.</p>
                </div>
                <div className='mb-4 text-white' >
                    <h1>Quick Links</h1>
                    <ul className='list-[square] list-inside'>
                        <li>Home</li>
                        <li>Services</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                </div>
                <div className='text-white'>
                    <h1>Subscribe</h1>
                    <p>Subscribe to our newsletter for the latest news</p>
                    <div className="join mt-4">
                        <div>
                            <label className="input validator join-item bg-white ">
                                <input className='placeholder-black' type="email" placeholder="Enter your email" required />
                            </label>
                            <div className="validator-hint hidden">Enter valid email address</div>
                        </div>
                        <button className="btn bg-linear-to-r from-[#f8b0ba] via-[#e4a86d] to-[#facc56] join-item text-black font-bold">Subscribe</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;