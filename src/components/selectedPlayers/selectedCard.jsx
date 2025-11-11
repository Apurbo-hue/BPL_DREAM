import React from 'react';

const SelectedCard = ({players,removePlayer}) => {

    const handleRemove=()=>
    {
        removePlayer(players)
    }
    
    console.log(players)
    return (
          <div className='max-w-7xl mx-auto my-4 p-4 flex justify-between items-center border rounded-xl'>
            <div className='flex items-center'>
                <figure>
                    <img className='w-8 h-8 rounded-lg' src={players["player-image"]} alt="" />
                </figure>
                <div className='ml-2'>
                    <h1 className='font-bold'>{players["player-name"]}</h1>
                    <p className='text-sm'>{players["player-role"]}</p>
                </div>
            </div>

            <div>
                <img onClick={handleRemove} src="https://i.ibb.co.com/KcqZkFWL/Vector.png" alt="x" />
            </div>

        </div>
    );
};

export default SelectedCard;