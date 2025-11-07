/**
 * Calculate distance between two points using Haversine formula
 * Returns distance in kilometers
 */
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371 // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(degrees) {
  return degrees * (Math.PI / 180)
}

/**
 * Optimize route using nearest neighbor algorithm
 * Starts from the given starting point and visits the nearest unvisited house
 */
export function optimizeRoute(houses, startPoint) {
  if (!startPoint || houses.length === 0) {
    return []
  }

  const unvisited = houses.filter(h => h.id !== startPoint.id)
  const route = [startPoint]
  let current = startPoint

  while (unvisited.length > 0) {
    // Find nearest unvisited house
    let nearestIndex = 0
    let minDistance = Infinity

    unvisited.forEach((house, index) => {
      const distance = calculateDistance(
        current.lat,
        current.lng,
        house.lat,
        house.lng
      )
      if (distance < minDistance) {
        minDistance = distance
        nearestIndex = index
      }
    })

    // Add nearest house to route and remove from unvisited
    const nearest = unvisited.splice(nearestIndex, 1)[0]
    route.push(nearest)
    current = nearest
  }

  return route
}

/**
 * Calculate total distance of a route in kilometers
 */
export function calculateRouteDistance(route) {
  if (route.length < 2) return 0

  let totalDistance = 0
  for (let i = 0; i < route.length - 1; i++) {
    totalDistance += calculateDistance(
      route[i].lat,
      route[i].lng,
      route[i + 1].lat,
      route[i + 1].lng
    )
  }

  return totalDistance
}
