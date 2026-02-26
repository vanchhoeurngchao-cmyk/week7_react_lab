import React from 'react'
import logo from '../assets/pn-logo.png'

function Header({batchName}) {
  return (
    <header id='header'>
        <img src={logo} alt="logo" />
        <h1>Student's Results of {batchName}</h1>
    </header>
  )
}

export default Header