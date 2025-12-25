import React from 'react'

const subways = [
  {
    name: 'Арбатская',
    code: 'Arbat',
  },
  {
    name: 'Александровский сад',
    code: 'Alexanders Garden',
  },
  {
    name: 'Московская',
    code: 'Moscow',
  },
  {
    name: 'Парк Культуры',
    code: 'Culture',
  },
  {
    name: 'Театральная',
    code: 'Theater',
  },
]

const FilterCafes = ({ value, onChange }) => {
  const handleChange = (e) => {
    onChange(e.target.value)
  }

  return (
    <div className='controls'>
      <select name='subway' id='subway' value={value} onChange={handleChange}>
        <option value='All'>Все</option>
        {subways.map((option) => (
          <option key={option.code} value={option.code}>
            {option.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default FilterCafes
