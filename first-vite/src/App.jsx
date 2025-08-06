import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from "./components/Footer"
import Card from './components/Card'
import './App.css'

function App() {

  return (
    <>
      <Navbar/>
      <div className="cards">
        <Card title="Rahul chauhan" desc="DSA Master" />
        <Card title="Kajal Chauhan" desc="12th Fail"/>
        <Card title="Rajan Chauhan" desc="Full stack developer"/>
        
        </div>
      <Footer/>
      </>
    
  )
}

export default App
