import React  from 'react'
import { useEffect,useState } from 'react'
import { Link } from 'react-scroll'
import './Navbar.css'
import logo from '../../assets/logo.png'
import menuicon from '../../assets/menu.png'
const Navbar = () => {
    const [sticky,setSticky]=useState(false)
    useEffect(()=>{
        window.addEventListener("scroll",()=>{
            window.scrollY
            > 500? setSticky(true):setSticky(false)
        })
    },[])
    const [mobilemenu,setMobileMenu]=useState(false)
    const toggleMenu=()=>{
        mobilemenu?setMobileMenu(false):setMobileMenu(true)
    }
  return (
    <nav className={`container ${sticky?"dark-nav":""}`}>
        <img src={logo} alt=""  className='logo'/>
        <ul className={`${mobilemenu?"":"hide-mobile-menu"}`}>
            <li><Link to="hero" smooth={true} offset={0} duration={500}>Home</Link></li>
            <li><Link to="programs" smooth={true} offset={-300} duration={500}>Project</Link></li>
            <li><Link to="about" smooth={true} offset={-150} duration={500}>About Us</Link></li>
            <li><Link to="photos" smooth={true} offset={-280} duration={500}>Gallery</Link></li>
            <li><Link to="testimonials" smooth={true} offset={-280} duration={500}>Testimonials</Link></li>
            <li><Link to='contact' smooth={true} offset={0} duration={500} className='btn'>Contact</Link></li>
            
        </ul>
        <img src={menuicon} alt="" className='menu-icon' onClick={toggleMenu} />
    </nav>
  )
}

export default Navbar