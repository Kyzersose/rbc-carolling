import { useState } from 'react'
import Papa from 'papaparse'
import './FileUpload.css'

function FileUpload({ onFileUpload }) {
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (!file) return

    setFileName(file.name)
    setError('')

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          // Expected CSV format: name, address, lat, lng
          const houses = results.data.map((row, index) => {
            const lat = parseFloat(row.lat || row.latitude)
            const lng = parseFloat(row.lng || row.lon || row.longitude)

            if (isNaN(lat) || isNaN(lng)) {
              throw new Error(`Invalid coordinates in row ${index + 1}`)
            }

            return {
              id: index,
              name: row.name || '',
              address: row.address || '',
              lat,
              lng
            }
          })

          if (houses.length === 0) {
            setError('No valid data found in CSV file')
            return
          }

          onFileUpload(houses)
        } catch (err) {
          setError(err.message)
        }
      },
      error: (err) => {
        setError('Failed to parse CSV file: ' + err.message)
      }
    })
  }

  return (
    <div className="file-upload">
      <h2>Upload House List</h2>
      <p className="file-upload-description">
        CSV file with columns: name, address, lat, lng
      </p>

      <label className="file-upload-label">
        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="file-upload-input"
        />
        <span className="file-upload-button">Choose CSV File</span>
      </label>

      {fileName && (
        <div className="file-upload-status success">
          Loaded: {fileName}
        </div>
      )}

      {error && (
        <div className="file-upload-status error">
          Error: {error}
        </div>
      )}
    </div>
  )
}

export default FileUpload
