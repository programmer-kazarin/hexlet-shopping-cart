import React, { useState, useEffect } from 'react'
import axios from 'axios'
import FilterCafes from './FilterCafes.jsx'

const CafesTable = () => {
  const [cafes, setCafes] = useState([])
  const [selectedSubway, setSelectedSubway] = useState('All')

  useEffect(() => {
    const fetchCafes = async () => {
      try {
        const response = await axios.get('/cafes')
        setCafes(response.data.cafes || [])
      } catch (error) {
        console.error('Error fetching cafes:', error)
      }
    }

    fetchCafes()
  }, [])

  const handleFilterChange = (value) => {
    setSelectedSubway(value)
  }

  const filteredCafes = selectedSubway === 'All'
    ? cafes
    : cafes.filter((cafe) => cafe.subwayCode === selectedSubway)

  return (
    <div className='cafesTable'>
      <FilterCafes value={selectedSubway} onChange={handleFilterChange} />
      <ul className='cardsList'>
        {filteredCafes.map((cafe) => (
          <li key={cafe.id} className='card'>
            <img src={cafe.img || 'https://via.placeholder.com/150'} alt='' />
            <h2>{cafe.name}</h2>
            <p>{cafe.desc}</p>
            <p>{cafe.address}</p>
            <p>Subway: {cafe.subwayCode}</p>
            <p>{cafe.workTime}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CafesTable
