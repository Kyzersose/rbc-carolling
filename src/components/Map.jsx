import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { optimizeRoute } from '../utils/routeCalculator'
import './Map.css'

// Fix for default marker icons in Leaflet with Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

function Map({ houses, startPoint, route, onRouteCalculated }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef([])
  const routeLineRef = useRef(null)

  // Initialize map
  useEffect(() => {
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView([43.6532, -79.3832], 13) // Toronto

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstanceRef.current)
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  // Update markers when houses change
  useEffect(() => {
    if (!mapInstanceRef.current) return

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove())
    markersRef.current = []

    if (houses.length === 0) return

    // Add markers for each house
    houses.forEach((house, index) => {
      const marker = L.marker([house.lat, house.lng])
        .addTo(mapInstanceRef.current)
        .bindPopup(`<b>${house.name || 'House ' + (index + 1)}</b><br>${house.address || ''}`)

      markersRef.current.push(marker)
    })

    // Fit map to show all markers
    const bounds = L.latLngBounds(houses.map(h => [h.lat, h.lng]))
    mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] })
  }, [houses])

  // Highlight start point
  useEffect(() => {
    if (!mapInstanceRef.current || !startPoint) return

    // Create a special marker for start point
    const startIcon = L.divIcon({
      className: 'start-marker',
      html: '<div style="background-color: #48bb78; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    })

    const startMarker = L.marker([startPoint.lat, startPoint.lng], { icon: startIcon })
      .addTo(mapInstanceRef.current)
      .bindPopup(`<b>Start Point</b><br>${startPoint.name || startPoint.address}`)

    return () => {
      startMarker.remove()
    }
  }, [startPoint])

  // Calculate and display route
  useEffect(() => {
    if (!mapInstanceRef.current || !startPoint || houses.length === 0) return

    // Calculate optimized route
    const optimizedRoute = optimizeRoute(houses, startPoint)
    onRouteCalculated(optimizedRoute)

    // Remove previous route line
    if (routeLineRef.current) {
      routeLineRef.current.remove()
    }

    // Draw route line
    const routeCoordinates = optimizedRoute.map(house => [house.lat, house.lng])
    routeLineRef.current = L.polyline(routeCoordinates, {
      color: '#4299e1',
      weight: 3,
      opacity: 0.7
    }).addTo(mapInstanceRef.current)

    // Add numbered markers for route order
    optimizedRoute.forEach((house, index) => {
      const numberIcon = L.divIcon({
        className: 'route-number',
        html: `<div style="background-color: #4299e1; color: white; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">${index + 1}</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      })

      L.marker([house.lat, house.lng], { icon: numberIcon })
        .addTo(mapInstanceRef.current)
    })

  }, [startPoint, houses])

  return <div ref={mapRef} className="map" />
}

export default Map
