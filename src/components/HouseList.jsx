import './HouseList.css'

function HouseList({ houses, startPoint, onStartPointSelect, route }) {
  if (houses.length === 0) {
    return (
      <div className="house-list">
        <h2>House List</h2>
        <p className="house-list-empty">Upload a CSV file to get started</p>
      </div>
    )
  }

  const getRoutePosition = (houseId) => {
    const index = route.findIndex(h => h.id === houseId)
    return index >= 0 ? index + 1 : null
  }

  return (
    <div className="house-list">
      <h2>House List ({houses.length})</h2>
      <p className="house-list-description">
        Click a house to set as starting point
      </p>

      <div className="house-list-items">
        {houses.map((house) => {
          const isStartPoint = startPoint?.id === house.id
          const routePosition = getRoutePosition(house.id)

          return (
            <div
              key={house.id}
              className={`house-item ${isStartPoint ? 'start-point' : ''}`}
              onClick={() => onStartPointSelect(house)}
            >
              <div className="house-item-header">
                {routePosition && (
                  <span className="route-number">{routePosition}</span>
                )}
                <div className="house-item-name">
                  {house.name || `House ${house.id + 1}`}
                </div>
                {isStartPoint && (
                  <span className="start-badge">START</span>
                )}
              </div>
              {house.address && (
                <div className="house-item-address">{house.address}</div>
              )}
              <div className="house-item-coords">
                {house.lat.toFixed(6)}, {house.lng.toFixed(6)}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default HouseList
