import React from 'react'
import './Photos.css'
import bonae from '../../assets/bonae.jpg'

import cuoicho from '../../assets/cuoicho.jpg'

import dalat from '../../assets/dalat.jpg'

import tub from '../../assets/tub.jpg'
const Photos = () => {
  return (
    <div className='photos'>
        <div className='gallery'>
            <img src={bonae} alt="" />
            <img src={cuoicho} alt="" />
            <img src={dalat} alt="" />
            <img src={tub} alt="" />
        </div>
        <button className='btn dark-btn'>See more things</button>
    </div>
  )
}

export default Photos