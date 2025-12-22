import React from 'react'
import FilterCafes from './FilterCafes.jsx'

export default class CafesTable extends React.Component {
  constructor(props) {
    super(props)
  }

  render() {
    return (
      <div className='cafesTable'>
        <FilterCafes />
        <ul class="cardsList"></ul>
      </div>
    )
  }
}
