import React,{useState} from 'react'
import './Contact.css'
const Contact = () => {
    const [result,setResult]=useState("")
    const summitForm=async(e)=>{
        e.preventDefault()
        setResult("sending")
        const formData = new FormData(e.target);
        formData.append("access_key", "ca7a0329-bca7-49e0-9d7c-d101849d93d3");
        const respond= await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
            })
        const data = await respond.json();
        setResult(data.success ? "Success!" : "Error");
    }
    return (
    <div className='contact'>
        <div className="contact-column">
            <h3>Send us a message</h3>
            <p>"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."</p>
            <ul>
                <li>stasianery123@gmail.com</li>
                <li>+84 0981 598 050</li>
                <li>Saigon,Vietnam</li>
            </ul>
        </div>
        <div className="contact-column">
            <form onSubmit={summitForm}>
                <label htmlFor="">Your name</label>
                <input type="text" name='name' placeholder='Enter your name' required />

                <label htmlFor="">Phone number</label>
                <input type="tel" name='phone' placeholder='Enter your phone number' required />

                <label htmlFor="">Write your message here</label>
                <textarea name="message" id="" rows="6" placeholder='Enter your message' required></textarea>
                <button type='submit' className='btn dark-btn'>Submit</button>

            </form>
            <span>{result}</span>
        </div>
    </div>
  )
}

export default Contact