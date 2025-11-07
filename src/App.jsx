import { useState } from 'react'
import Map from './components/Map'
import FileUpload from './components/FileUpload'
import HouseList from './components/HouseList'
import './App.css'

function App() {
  const [houses, setHouses] = useState([])
  const [startPoint, setStartPoint] = useState(null)
  const [route, setRoute] = useState([])

  const handleFileUpload = (parsedData) => {
    setHouses(parsedData)
  }

  const handleStartPointSelect = (house) => {
    setStartPoint(house)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>RBC Carolling Route Planner</h1>
      </header>

      <div className="main-content">
        <aside className="sidebar">
          <FileUpload onFileUpload={handleFileUpload} />
          <HouseList
            houses={houses}
            startPoint={startPoint}
            onStartPointSelect={handleStartPointSelect}
            route={route}
          />
        </aside>

        <main className="map-container">
          <Map
            houses={houses}
            startPoint={startPoint}
            route={route}
            onRouteCalculated={setRoute}
          />
        </main>
      </div>
    </div>
  )
}

export default App
