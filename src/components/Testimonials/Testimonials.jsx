import React ,{useRef} from 'react'
import './Testimonials.css'
import nexticon from '../../assets/next.png'
import backicon from '../../assets/back.png'
import user from '../../assets/dono.jpg'
const Testimonials = () => {
    const slider=useRef()
    let tx=0
    const slideForward=()=>{
        if(tx>-50){
            tx-=25
        }else{
            tx=0
        }
        slider.current.style.transform=`translateX(${tx}%)`
    }
    const slideBackward=()=>{
        if(tx<0){
            tx+=25
        }else{
            tx=-50
        }
        slider.current.style.transform=`translateX(${tx}%)`
    }
  return (
    <div className='testimonials'>
        <img src={nexticon} alt="" className='next-btn' onClick={slideForward}/>
        <img src={backicon} alt="" className='back-btn' onClick={slideBackward}/>
        <div className='slider'>
            <ul ref={slider}>
                <li>
                    <div className="slide">
                       <div className='user-info'>
                            <img src={user} alt="" />
                            <div>
                                <h3> Donno same</h3>
                                <span>Sydney,Australia</span>
                            </div>
                       </div> 
                       <p>

                       </p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                       <div className='user-info'>
                            <img src={user} alt="" />
                            <div>
                                <h3> Donno same</h3>
                                <span>Sydney,Australia</span>
                            </div>
                       </div> 
                       <p>

                       </p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                       <div className='user-info'>
                            <img src={user} alt="" />
                            <div>
                                <h3> Donno same</h3>
                                <span>Sydney,Australia</span>
                            </div>
                       </div> 
                       <p>

                       </p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                       <div className='user-info'>
                            <img src={user} alt="" />
                            <div>
                                <h3> Donno same</h3>
                                <span>Sydney,Australia</span>
                            </div>
                       </div> 
                       <p>

                       </p>
                    </div>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Testimonials