import { Typography, Box, Button } from '@mui/material'
import React, { useState } from 'react'
import SendIcon from '@mui/icons-material/Send'
import EmailBtn from './components/EmailBtn'
import './App.css'






function App() {




  return (
    <>
      <header>
        <Typography variant='h4' sx={{ ml: 1 }}> N</Typography>
      </header>


      <Box sx={{ color: '#FFF', textShadow: '1px 2px 10px black', maxWidth: '100vw', mt: 3, ml: 1, boxSizing: 'border-box' }}>

        <Typography variant='h4' sx={{ fontWeight: 500 }}>Eaí, sou Nathan, Desenvolvedor de Software</Typography>

      </Box>

      <EmailBtn />

    </>
  )
}

export default App
