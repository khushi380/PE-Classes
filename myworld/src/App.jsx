import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from'./components/Header.jsx'
import Registration from './components/Registration.jsx'
import Footer from'./components/Footer.jsx'       //

export default function App() {
  const x = ["Demeed","6","Student"];
  const c={name:"AWS", location:"Delhi",estdyear:1998};

  return (
    <div>

    <Header title="My First App"/>
    <Header title = "Lets Explore Some New"/>
    <Registration/>
    <Footer year={x} company={c}/>
    
        
    
    </div>
    

  )
}

//React works on component programming either functional or class component
//components- for reuseablity and complexity 
//1. functional and class component

//all declaration and etc are outside the return
//dynamic programming inside the return 
//Header is for calling of component