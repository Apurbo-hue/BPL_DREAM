import React, { useState } from 'react';
import human_icon from '../../assets/Group.png'
import flag from '../../assets/flag.png'
import { toast } from 'react-toastify';


const Players = ({ player,availableBalance,setAvailableBalance,selectedPlayers,setSelectedPlayers }) => {

    const [isSelected,setIsSelected]=useState(false)
    const playerPrice= player["price"].split('$').join('').split(',').join('')

 

    const handleSelectAlert=()=>{

            if(selectedPlayers.length===6){
          toast('Already selected 6 players')
          return;
    }  

       if(availableBalance<playerPrice)
    {    
         toast('Not Enough money')
        return;          
    }
    

    }
  
    return (

        <div className="card lg:mx-10 my-10 py-4 px-12 sm:px-6 border ">
            <figure>
                <img className='rounded-xl w-full'
                    src={player["player-image"]}
                    alt="Shoes" />
            </figure>

            <div className="card-body">

                <div className='flex'>
                    <figure className='mr-4'><img className='w-4 object-cover' src={human_icon} alt="" /></figure>

                    <h2 className="card-title">{player["player-name"]}</h2>
                </div>


                <div className='flex justify-between pb-2 border-b'>
                    <div className='flex items-center'>
                        <img className='mr-4 w-4 h-4' src={flag} alt="" />
                        <span>{player["player-country"]}</span>
                    </div>
                    <span className='bg-[#999DA0] p-1 rounded-sm'>{player["player-role"]}</span>
                </div>

                <h1>Rating: {player["rating"]}</h1>
                <h1>Batting Style: {player["batting-style"]}</h1>


                <div className="card-actions items-center justify-between">
                    <span>Price: {player["price"]}</span>
                       
 
                    <button disabled={isSelected} onClick={()=>{setIsSelected(!isSelected);handleSelectAlert();setAvailableBalance(availableBalance-playerPrice); setSelectedPlayers([...selectedPlayers,player])}} className={`${isSelected?'btn btn-soft':'btn btn-primary' }`}>{isSelected?'Selected':'Choose Player'}</button>
                </div>
            </div>
        </div>
    );
};

export default Players;