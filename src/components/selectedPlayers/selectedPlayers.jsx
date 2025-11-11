import React from 'react';
import SelectedCard from './selectedCard';

const SelectedPlayers = ({ selectedPlayers, removePlayer }) => {
    return (
   <>
      {
        selectedPlayers.map(players=><SelectedCard removePlayer={removePlayer} players={players}></SelectedCard>)
      }
   </>
    );
};

export default SelectedPlayers;