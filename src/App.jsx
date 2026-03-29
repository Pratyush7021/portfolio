import React from 'react'
import  Navbar  from './components/Navbar'
import First_page from './components/First_page'

import Footer  from './components/Footer'
import SecondPage from './components/SecondPage'

const App = () => {
  return (
    <div className='font-sans antialiased'>
      <Navbar />
      <First_page />
      <SecondPage />
      {/* <Footer /> */}
    </div> 
  )
}

export default App


