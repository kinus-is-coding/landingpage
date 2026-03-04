import React from 'react'
import './Title.css'
const Title = ({title,content}) => {
  return (
    <div className='title'>
        <p>{content}</p>
        <h2>{title}</h2>
    </div>
  )
}

export default Title