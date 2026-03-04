import React from 'react'
import './Project.css'
import website from "../../assets/website.jpg"
import valorant from "../../assets/valorant.png"
import contest from "../../assets/contest.jpg"

const Project = () => {
  return (
    <div className='programs'>
        <div className="program">
            <img src={website} alt="" />
            <div className='caption'>
             <p>Website</p>
            </div>
        </div>
        <div className="program">
            <img src={valorant} alt="" />
            <div className='caption'>
             <p>Website</p>
            </div>
        </div>
        <div className="program">
            <img src={contest} alt="" />
            <div className='caption'>
             <p>Website</p>
            </div>
        </div>

    </div>
  )
}

export default Project