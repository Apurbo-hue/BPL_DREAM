import React, { use } from 'react';
import Players from './players';

const AvailablePlayers = ({fetchData,availableBalance,setAvailableBalance,selectedPlayers,setSelectedPlayers}) => {

    const playersData = use(fetchData)
   
    return (
        <div className='grid sm:grid-cols-3 max-w-7xl mx-auto'>
            {playersData.map((player)=><Players availableBalance={availableBalance} setAvailableBalance={setAvailableBalance}
            selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} player={player}></Players>)}
        </div>
    );
};
 
export default AvailablePlayers;