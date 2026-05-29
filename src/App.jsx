import { useState } from 'react'
import viteLogo from './assets/vite.svg'
import './App.css'

import { Button } from './components/atoms/Button/Button.jsx';
import {Navbar} from './components/organisms/Navbar/Navbar.jsx';
import { AboutSection } from './components/organisms/AboutSection/AboutSection.jsx'
import { CompaniesMarquee } from './components/organisms/CompaniesMarquee/CompaniesMarquee.jsx'
import { ProjectsSection } from './components/organisms/ProjectsSection/ProjectsSection.jsx'
import { Footer } from './components/organisms/Footer.jsx/Footer.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <Navbar/>

      {/* <Button>hola</Button> */}

    <AboutSection/>

    <CompaniesMarquee/>

    <ProjectsSection/>

    <Footer/>
    </>
  )
}

export default App
