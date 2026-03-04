
import Navbar from "./components/Navbar/Navbar"
import Hero from "./components/Hero/Hero"
import Project from "./components/Project/Project"
import Title from "./components/Titile/Title"
import About from "./components/About/About"
import Photos from "./components/Photos/Photos"
import Testimonials from "./components/Testimonials/Testimonials"
import Contact from "./components/Contact/Contact"
import Footer from "./components/Footer/Footer"
function App() {
  

  return (
    <div>
      <Navbar/>
      <Hero/>
      
      <div className="container">
        <Title title={"What we offer"} content={"Our program"}/>
        <Project/>
        <About/>
        <Title title={"Photos"} content={"Gallery"}/>
        <Photos/>
        <Title title={"Members"} content={"comments of"}/>
        <Testimonials/>
        <Title title={"Contact Us"} content={"Get in touch"}/>
        <Contact/>
        <Footer/>
      </div>
      
    </div>
  )
}

export default App
