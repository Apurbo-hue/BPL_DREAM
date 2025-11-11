import './App.css'
import AvailablePlayers from './components/availablePlayers/availablePlayers'
import SelectedPlayers from './components/selectedPlayers/selectedPlayers'
import NavBar from './components/navBar/navBar'
import { ToastContainer } from 'react-toastify';
import { Suspense, useState } from 'react'
import Footer from './components/footer/footer';

const fetchData = fetch('/players.json').then(res => res.json())




function App() {
  const [toggle, setToggle] = useState(true)
  const [availableBalance,setAvailableBalance]=useState(500000)
  const [selectedPlayers,setSelectedPlayers]=useState([])
 
  const removePlayer=(removeData)=>{
      const filteredData = selectedPlayers.filter(delPlayer=>delPlayer["player-name"]!==removeData["player-name"])

       setSelectedPlayers(filteredData)
       setAvailableBalance(availableBalance+Number(removeData["price"].split('$').join('').split(',').join('')))
  }


  return (
    <>
      <NavBar availableBalance={availableBalance}></NavBar>

      <div className=' max-w-7xl mx-auto flex justify-between items-center'>
        <h1 className='font-bold'>{toggle?'Available players':`Selected players (${selectedPlayers.length}/6)`}</h1>
        <div className='flex rounded-2xl border  border-gray-300'>
          <span className={`py-2 px-4 border-gray-400 rounded-l-2xl ${toggle?'bg-[#E7FE29] text-black font-bold':''}`} onClick={() => { setToggle(true) }}> Available</span>
          <span className={`py-2 px-4 border-gray-400 rounded-r-2xl ${toggle===false?'bg-[#E7FE29] text-black font-bold':''}'`} onClick={() => { setToggle(false)}}>selected ({selectedPlayers.length})</span>
        </div>

      </div>

      <div>
        {toggle ?
          <Suspense fallback={<div className='max-w-7xl mx-auto text-center'><span className="loading loading-dots loading-xl"></span></div>}>
            <AvailablePlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} fetchData={fetchData}></AvailablePlayers>
          </Suspense>
          :
          <SelectedPlayers removePlayer={removePlayer} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></SelectedPlayers>
        }
      </div>

      <Footer></Footer>

      <ToastContainer />


    </>
  )
}

export default App 
