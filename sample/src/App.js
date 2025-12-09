import React from 'react'
import NavBar from './Components/NavBar/NavBar'
import './Components/NavBar/NavBar.css'
import './App.css'
import Banner from './Components/Banner/Banner'
import RowPost from './Components/RowPost/RowPost'
import {orginals,action,comedy} from './urls'

function App() {
  return (
    <div>
      <NavBar/>
      <Banner/>
      <RowPost url={orginals}title="Netflix Orginals"/>
      <RowPost url={action} title="Actions" isSmall/>
      <RowPost url={comedy} title="Comedy" isSmall/>
    </div>
  )
}

export default App

