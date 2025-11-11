import React from 'react';
import navimg from '../../assets/logo.png'
import dollar from '../../assets/dollar-1.png'

const NavBar = ({availableBalance}) => {
    return (
        <div className="navbar max-w-7xl mx-auto">
            <div className="flex-1">
                <a className="text-xl">
                    <img className='w-[60px] h-[60px]' src={navimg} alt="" />
                </a>
            </div>
            <div className="flex gap-2">
                <span>$ {availableBalance}</span>
                <span> Coin</span>
                <img src={dollar} alt="" />
            </div>
        </div>
    );
};

export default NavBar;