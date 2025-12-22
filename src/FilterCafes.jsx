import React from 'react'

export default class FilterCafes extends React.Component {
  constructor(props) {
    super(props)
  }

  render() {
    return (
      <div className='controls'>
        <select name='subway' id='subway'>
          <option value='All'>Все</option>
        </select>
      </div>
    )
  }
}
